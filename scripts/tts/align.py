"""Split an actor's mono PCM take using a script and faster-whisper word timestamps.

python scripts/tts/align.py take.json take.wav words.json outdir

The QC file uses seconds relative to the original recording. A missing line has
no output file. Each pair of adjacent lines shares a silence, or a single
fallback cut flagged 'no_pause' for listening. The excerpts never overlap.
"""
import argparse
from array import array
from difflib import SequenceMatcher
import json
import math
from pathlib import Path
import re
import sys
import wave


RATE = 24000
FRAME = RATE // 100  # 10 ms
PAD = 0.080
SEARCH = 0.45


def tokens(text):
    # Keep words inside editorial brackets. Ignore stress marks, case, and ё/е.
    plain = text.casefold().replace("ё", "е").replace("\u0301", "").replace("+", "")
    return re.findall(r"[^\W_]+", plain)


def read_words(data, duration):
    words = []
    for row in data:
        start, end = float(row["start"]), float(row["end"])
        if not (0 <= start <= end and math.isfinite(end)):
            raise ValueError(f"Bad timestamp: {row}")
        if words and start < words[-1][1]:
            raise ValueError(f"Words out of order: {row}")
        # A hyphenated word may be one timestamp or several. Never invent
        # a cut inside a single timestamp.
        for token in tokens(row["word"]):
            words.append((token, start, end))
    if words and words[-1][1] > duration + SEARCH:
        raise ValueError("Transcript extends past this WAV. Check the input pair.")
    return words


def align(lines, heard):
    """Return one half-open ASR word range per line, in recording order.

    Exact runs anchor the whole take, including short repeated utterances.
    Interpolate only inside replacements. A deletion spans no ASR words.
    Insertions between lines stay unassigned, never part of a clean reading.
    """
    script, boundaries = [], [0]
    for line in lines:
        part = tokens(line["text"])
        if not part:
            raise ValueError(f"No words in line {line['id']}")
        script.extend(part)
        boundaries.append(len(script))
    starts, ends = {}, {}
    matcher = SequenceMatcher(None, script, heard, autojunk=False)
    for tag, a, b, x, y in matcher.get_opcodes():
        if tag == "insert":
            continue
        for i in range(a, b):
            starts[i] = x + round((i - a) * (y - x) / (b - a))
            ends[i + 1] = x + round((i + 1 - a) * (y - x) / (b - a))
    return [(starts[a], ends[b]) for a, b in zip(boundaries, boundaries[1:])]


def quiet_intervals(pcm):
    """Find sustained low-energy intervals relative to the take's noise floor."""
    data = array("h", pcm)
    if sys.byteorder != "little":
        data.byteswap()
    levels = []
    for i in range(0, len(data), FRAME):
        samples = data[i:i + FRAME]
        levels.append(math.sqrt(sum(x * x for x in samples) / len(samples)))
    ordered = sorted(levels)
    floor = ordered[len(ordered) // 10]
    loud = ordered[int(len(ordered) * 0.95)]
    threshold = max(4, loud * 0.012, min(floor * 2.5, loud * 0.06))
    pauses, begin = [], None
    for i, level in enumerate(levels + [math.inf]):
        if level < threshold:
            if begin is None:
                begin = i
        elif begin is not None:
            if i - begin >= 4:
                pauses.append((begin / 100, min(i / 100, len(data) / RATE)))
            begin = None
    return pauses


def edge(words, index, first, pauses, duration, flags):
    """Snap a word edge to a nearby silence, preferring longer pauses."""
    _, start, end = words[index]
    target = start if first else end
    middle = (start + end) / 2
    neighbor = index - 1 if first else index + 1
    limit = 0 if first else duration
    if 0 <= neighbor < len(words):
        _, n_start, n_end = words[neighbor]
        limit = (n_start + n_end) / 2
        if (first and n_end > start) or (not first and n_start < end):
            flags.add("timestamp_overlap")
    choices = []
    for a, b in pauses:
        if a > target + SEARCH:
            break
        if b < target - SEARCH:
            continue
        # Never jump across the adjacent short utterance to find silence.
        # Some ASR words absorb a long pause, putting their midpoint in it.
        if first and (b < limit or (b > middle and not a <= target < b < end)):
            continue
        if not first and (a > limit or (a < middle and not start < a < target <= b)):
            continue
        distance = max(a - target, target - b, 0)
        score = distance - min(b - a, 0.28) * 0.65
        choices.append((score, a, b))
    if choices:
        _, a, b = min(choices)
        if b - a < 0.05:
            flags.add("short_pause")
        # Reusing a little silence on both sides is safe for short gaps.
        return max(a, b - PAD) if first else min(b, a + PAD)
    if first and target <= PAD:
        return 0
    if not first and target >= duration - PAD:
        return duration
    flags.add("no_pause")
    return max(0, target - PAD) if first else min(duration, target + PAD)


def shared_pause(left, right, pauses):
    """Choose one pause for both cuts, even if ASR assigned it to a word.

    The first word of the next phrase sometimes starts at the end of the
    previous phrase in Whisper's timestamps. Search up to that word's *end*
    and prefer sustained gaps over tiny quiet consonants near the marks.
    """
    _, last_start, last_end = left
    _, next_start, next_end = right
    target = (last_end + next_start) / 2
    choices = []
    for a, b in pauses:
        if a > max(last_end, next_start) + SEARCH:
            break
        if b < min(last_end, next_start) - SEARCH:
            continue
        # A pause can extend inside a timestamp but may not consume the
        # whole adjacent word. Allow a little timestamp jitter at either end.
        if a < last_start - 0.05 or b > next_end + 0.05:
            continue
        distance = max(a - target, target - b, 0)
        drift = abs(a - last_end) + abs(b - next_start)
        score = distance + 0.12 * drift - 0.65 * min(b - a, 1.0)
        choices.append((score, a, b))
    if not choices:
        return target, target, "no_pause"
    _, a, b = min(choices)
    if b - a < 2 * PAD:
        return (a + b) / 2, (a + b) / 2, "short_pause" if b - a < 0.10 else None
    return a + PAD, b - PAD, None


def plan_cuts(ranges, words, pauses, duration):
    """Calculate all boundaries before writing audio. Skip empty lines."""
    plan = [[None, None, set()] for _ in ranges]
    present = [i for i, (start, end) in enumerate(ranges) if start < end]
    if not present:
        return plan
    first, last = present[0], present[-1]
    # These are generated, isolated takes. A timestamp can fall inside an
    # unstressed final syllable (e.g. «Фракию»). Keep both outside edges intact.
    plan[first][0] = 0
    plan[last][1] = duration
    for i, j in zip(present, present[1:]):
        left, right = ranges[i][1] - 1, ranges[j][0]
        flags_i, flags_j = plan[i][2], plan[j][2]
        if left + 1 < right:
            # Words omitted from the script may separate two clean readings.
            # Exclude that material only when there are two distinct gaps.
            a = edge(words, left, False, pauses, duration, flags_i)
            b = edge(words, right, True, pauses, duration, flags_j)
            if a <= b:
                plan[i][1], plan[j][0] = a, b
                continue
        a, b, issue = shared_pause(words[left], words[right], pauses)
        if issue:
            flags_i.add(issue)
            flags_j.add(issue)
        if words[left][2] > words[right][1]:
            flags_i.add("timestamp_overlap")
            flags_j.add("timestamp_overlap")
        # A short line with inconsistent timestamps must never reverse time.
        a = min(duration, max(a, plan[i][0]))
        b = min(duration, max(a, b))
        plan[i][1], plan[j][0] = a, b
    return plan


def compare(expected, actual, flags):
    changes, matched = [], 0
    matcher = SequenceMatcher(None, expected, actual, autojunk=False)
    for tag, a, b, x, y in matcher.get_opcodes():
        if tag == "equal":
            matched += b - a
            continue
        changes.append({"op": tag, "expected": " ".join(expected[a:b]),
                        "heard": " ".join(actual[x:y])})
        if a == 0 or b == len(expected):
            flags.add("edge_mismatch")
        if max(b - a, y - x) >= 3:
            flags.add("long_difference")
    # Penalize both omissions and insertions, including repeated phrases.
    match = matched / max(len(expected), len(actual))
    if match < 0.85:
        flags.add("low_match")
    return round(match, 4), changes


def split(take, wav, transcript, outdir):
    lines = json.loads(take.read_text(encoding="utf-8-sig"))["lines"]
    ids = set()
    for line in lines:
        key = line["id"]
        if not re.fullmatch(r"[a-zA-Z0-9_-]+", key) or key.lower() in ids:
            raise ValueError(f"Unsafe or duplicate id: {key}")
        if (outdir / f"{key}.wav").resolve() == wav.resolve():
            raise ValueError("Refusing to overwrite the input recording")
        ids.add(key.lower())
    with wave.open(str(wav), "rb") as source:
        if (source.getframerate(), source.getnchannels(), source.getsampwidth()) != (RATE, 1, 2):
            raise ValueError("Expected 24 kHz mono 16-bit PCM WAV")
        pcm = source.readframes(source.getnframes())
    if not lines or not pcm:
        raise ValueError("Empty take or recording")
    duration = len(pcm) / (RATE * 2)
    words = read_words(json.loads(transcript.read_text(encoding="utf-8-sig")), duration)
    heard = [word[0] for word in words]
    ranges = align(lines, heard)
    pauses = quiet_intervals(pcm)
    cuts = plan_cuts(ranges, words, pauses, duration)
    outdir.mkdir(parents=True, exist_ok=True)
    report = {"take": take.stem, "duration": duration, "issues": [], "lines": []}
    for i, (line, (left, right)) in enumerate(zip(lines, ranges)):
        start, end, flags = cuts[i]
        match, diff = compare(tokens(line["text"]), heard[left:right], flags)
        row = {"id": line["id"], "start": None, "end": None, "match": match,
               "diff": diff, "heard": " ".join(heard[left:right]), "file": None}
        before = ranges[i - 1][1] if i else 0
        after = ranges[i + 1][0] if i + 1 < len(lines) else len(words)
        if before < left or after > right:
            flags.add("unassigned_words")
            row["extra_before"] = " ".join(heard[before:left])
            row["extra_after"] = " ".join(heard[right:after])
        if left == right:
            flags.add("missing")
        else:
            a, b = round(start * RATE), round(end * RATE)
            if b <= a or any(x <= start and y >= end for x, y in pauses):
                flags.add("missing")
            else:
                path = outdir / f"{line['id']}.wav"
                with wave.open(str(path), "wb") as target:
                    target.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
                    target.writeframes(pcm[2 * a:2 * b])
                row.update(start=a / RATE, end=b / RATE, file=path.name)
        row.update(review=bool(flags), flags=sorted(flags))
        if flags:
            report["issues"].append(line["id"])
        report["lines"].append(row)
    qc = outdir / f"{take.stem}-qc.json"
    qc.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ("take", "wav", "transcript", "outdir"):
        parser.add_argument(field, type=Path)
    result = split(**vars(parser.parse_args()))
    print(f"{len(result['lines'])} lines, {len(result['issues'])} to review: "
          + ", ".join(result["issues"]))
