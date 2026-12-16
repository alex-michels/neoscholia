"""Assemble Zacher I from split/<chapter>-<index>.wav. Add --master for tagged MP3s."""
import argparse
import json
import math
import os
import subprocess
import sys
import tempfile
import wave
from array import array
from pathlib import Path
from statistics import median

RATE = 24000
MS = RATE // 1000
ALBUM = "Эпитома Юлия Валерия. Книга I"
TRANSLATOR = "Александр Михельс"


def pause(left, right):
    """Desired quiet time between voiced parts, in milliseconds."""
    end = left["text"].rstrip(' »”"’)]—')
    aside = any(x["speaker"] == "narrator" and x["text"].lstrip().startswith("—")
                for x in (left, right))
    if aside:
        return 190 if end.endswith((".", "!", "?", "…")) else 125
    change = left["speaker"] != right["speaker"]
    if end.endswith(":"):
        return 270 if change else 210
    if end.endswith((".", "!", "?", "…")):
        return 410 if change else 335
    return 175 if change or end.endswith((",", ";")) else 130


def soften_clicks(pcm, peaks, step):
    """Attenuate isolated transients in room tone, without shifting any samples."""
    clicks = []
    # Each flank must contain 21 quiet 5 ms frames. Keep speech, breaths and
    # clusters intact, even when a transient there sounds like a click.
    for i in range(22, len(peaks) - 24):
        peak = peaks[i]
        if not 54 <= peak <= 1700 or peak != max(peaks[i - 1:i + 4]):
            continue
        sides = peaks[i - 22:i - 1] + peaks[i + 4:i + 25]
        if max(sides) > min(120, .8 * peak):
            continue
        floor = median(sides)
        if floor > 44 or peak < 3.2 * floor or sum(x > max(50, .2 * peak) for x in sides) > 4:
            continue
        if clicks and i - clicks[-1] < 25:
            continue
        # Reduce the 25 ms event to the local noise floor with 3 ms ramps.
        gain = floor / peak
        start, end = (i - 1) * step, (i + 4) * step
        for j in range(start, end):
            pcm[j] = round(pcm[j] * gain)
        fade = 3 * MS
        for j in range(fade):
            factor = gain + (1 - gain) * (.5 - .5 * math.cos(math.pi * j / fade))
            pcm[start - j - 1] = round(pcm[start - j - 1] * factor)
            pcm[end + j] = round(pcm[end + j] * factor)
        clicks.append(i)
    return clicks


def read_clip(path, match_levels=True):
    with wave.open(str(path), "rb") as wav:
        if wav.getparams()[:3] != (1, 2, RATE):
            raise ValueError(f"{path.name}: expected mono 16-bit 24000 Hz PCM")
        n = wav.getnframes()
        data = wav.readframes(n)
    if not n or len(data) != 2 * n:
        raise ValueError(f"{path.name}: empty or truncated WAV")
    pcm = array("h", data)
    if sys.byteorder == "big":
        pcm.byteswap()
    # Detect only quiet margins. Keep extra room for low-level consonants.
    step = 5 * MS
    peaks = [max(map(abs, pcm[i:i + step])) for i in range(0, n, step)]
    clicks = soften_clicks(pcm, peaks, step)
    if clicks:
        print(f"{path.name} softened clicks (s): " + ", ".join(f"{i * .005:.3f}" for i in clicks))
    active = [i * step for i, peak in enumerate(peaks) if peak > 80]
    if not active:
        raise ValueError(f"{path.name}: no audible speech")
    before, after = active[0], max(0, n - active[-1] - step)
    if not match_levels:
        return pcm, before, after, 0, False
    # Median active 20 ms RMS, ignoring pauses and isolated peak levels.
    powers = []
    for i in range(0, n, 20 * MS):
        frame = pcm[i:i + 20 * MS:4]
        powers.append(sum(x * x for x in frame) / len(frame))
    powers.sort()
    top = powers[int(len(powers) * .95)] or powers[-1]
    if not top:
        raise ValueError(f"{path.name}: no measurable speech level")
    level = 10 * math.log10(median(x for x in powers if x >= top / 100) / 32768**2)
    quiet = powers[len(powers) // 10] < top / 100
    return pcm, before, after, level, quiet


def assemble(path, lines, inputs):
    match_levels = len({line["speaker"] for line in lines}) > 1
    clips = [read_clip(p, match_levels) for p in inputs]
    levels = {}
    for line, clip in zip(lines, clips):
        levels.setdefault(line["speaker"], []).append(clip[3])
    levels = {key: median(values) for key, values in levels.items()}
    reference = levels.get("narrator", median(levels.values()))
    with wave.open(str(path), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframesraw(b"\0\0" * max(0, 125 * MS - clips[0][1]))
        for i, (line, (pcm, before, after, level, quiet)) in enumerate(zip(lines, clips)):
            if len(clips) > 1:
                lead = min(before, (55 if i else 200) * MS)
                tail = min(after, (70 if i + 1 < len(clips) else 360) * MS)
                pcm = pcm[before - lead:len(pcm) - after + tail]
                if i:
                    gap = pause(lines[i - 1], line) * MS - previous_tail - lead
                    wav.writeframesraw(b"\0\0" * max(0, gap))
                previous_tail = tail
            offset = reference - levels[line["speaker"]]
            if abs(offset) > 2:
                # Never lift an unusually faint or persistently noisy recording.
                boost = 3 if quiet and level > -36 else 0
                db = max(-5, min(boost, offset * .65))
                gain = min(10 ** (db / 20), 30000 / max(map(abs, pcm)))
                if gain != 1:
                    pcm = array("h", (round(x * gain) for x in pcm))
            fade = min(4 * MS, len(pcm) // 2)
            for j in range(fade):
                factor = .5 - .5 * math.cos(math.pi * j / fade)
                pcm[j] = round(pcm[j] * factor)
                pcm[-1 - j] = round(pcm[-1 - j] * factor)
            if sys.byteorder == "big":
                pcm.byteswap()
            wav.writeframesraw(pcm.tobytes())
        wav.writeframesraw(b"\0\0" * max(0, 200 * MS - clips[-1][2]))


def encode(wav, path, chapter):
    from master import master
    raw = path.with_name("master.mp3")
    master(wav, raw, f"{ALBUM}. Глава {chapter}")
    # Copy the verified MP3 bitstream while adding book and translation credits.
    subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-i", str(raw), "-map", "0:a:0",
                    "-c:a", "copy", "-metadata", f"album={ALBUM}", "-metadata", f"track={chapter}",
                    "-metadata", f"artist={TRANSLATOR}",
                    "-metadata", f"comment=Перевод с латинского и комментарии — {TRANSLATOR}. Neoscholia, 2026.",
                    str(path)], check=True)


def build(book, chapter, lines, with_master, force):
    wav = book / "assembled" / f"ru-c{chapter}.wav"
    mp3 = book / "mp3" / f"ru-c{chapter}.mp3"
    make_wav = force or not wav.is_file()
    make_mp3 = with_master and (force or not mp3.is_file())
    if not (make_wav or make_mp3):
        print(f"I.{chapter} already assembled")
        return True
    inputs = [book / "split" / f"{chapter}-{i}.wav" for i in range(len(lines))]
    missing = [p.name for p in inputs if not p.is_file()]
    if make_wav and missing:
        print(f"I.{chapter} missing: " + ", ".join(missing), file=sys.stderr)
        return False
    with tempfile.TemporaryDirectory(dir=book) as tmp:
        staged = Path(tmp)
        if make_wav:
            assemble(staged / wav.name, lines, inputs)
        if make_mp3:
            encode(staged / wav.name if make_wav else wav, staged / mp3.name, chapter)
        for path in (wav, mp3):
            ready = staged / path.name
            if ready.is_file():
                path.parent.mkdir(exist_ok=True)
                if force:
                    ready.replace(path)
                elif os.name == "nt":
                    ready.rename(path)  # Windows refuses to overwrite an existing target.
                else:
                    os.link(ready, path)
                print(f"I.{chapter} saved {path.name}")
    return True


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("book", type=Path)
    parser.add_argument("--chapters", help="Comma-separated chapter numbers, e.g. 2,3")
    parser.add_argument("--master", action="store_true", help="Also encode MP3 using FFmpeg")
    parser.add_argument("--force", action="store_true", help="Rebuild requested outputs")
    args = parser.parse_args()
    roles = Path(__file__).with_name("zacher-1-roles.json")
    chapters = json.loads(roles.read_text(encoding="utf-8-sig"))["chapters"]
    selected = (list(chapters) if args.chapters is None else
                list(dict.fromkeys(x.strip() for x in args.chapters.split(","))))
    if any(key not in chapters for key in selected):
        parser.error("Unknown chapter. Choose from " + ",".join(chapters))
    ok = True
    for key in selected:
        try:
            if not build(args.book, key, chapters[key], args.master, args.force):
                ok = False
        except (ValueError, EOFError, wave.Error, OSError, subprocess.CalledProcessError, SystemExit) as exc:
            print(f"I.{key} failed: {exc}", file=sys.stderr)
            ok = False
    sys.exit(0 if ok else 1)
