"""Master a spoken WAV. Usage: python scripts/tts/master.py IN.wav OUT.mp3 [--title TITLE]

Requires FFmpeg with libmp3lame. No network access or changes to the source file.
"""
import argparse
import re
import shutil
import subprocess
import tempfile
from pathlib import Path


TARGET = -17.0
# Filter only the reflections, keeping bass and sibilants in the centre.
# M + S, M - S folds back to M. The shorter (dry) stream sets the duration.
VOICE = (
    "aformat=sample_fmts=fltp:channel_layouts=mono,highpass=f=58,"
    "equalizer=f=145:t=q:w=0.85:g=1.5,equalizer=f=340:t=q:w=1:g=-0.7,"
    "equalizer=f=2800:t=q:w=0.85:g=1,"
    "acompressor=threshold=0.16:ratio=1.6:attack=6:release=110:knee=2.5,"
    "asplit[dry][room];"
    "[room]highpass=f=250,lowpass=f=5200,pan=stereo|c0=c0|c1=c0,"
    "adelay=11|19,pan=mono|c0=0.055*c0-0.045*c1[side];"
    "[dry][side]amerge=inputs=2,pan=stereo|c0=c0+c1|c1=c0-c1"
)


def ffmpeg(source, filters, *output):
    cmd = ["ffmpeg", "-hide_banner", "-nostdin", "-nostats", "-xerror",
           "-i", str(source), "-map", "0:a:0", "-af", filters, *output]
    run = subprocess.run(cmd, stderr=subprocess.PIPE, encoding="utf-8", errors="replace")
    if run.returncode:
        raise SystemExit(run.stderr[-1600:])
    return run.stderr


def measure(path, process="anull"):
    # Count decoded samples before processing. MP3 container duration includes padding.
    log = ffmpeg(path, "aresample=48000,astats=measure_perchannel=none:measure_overall=Number_of_samples,"
                 + process + ",ebur128=peak=true:framelog=verbose", "-f", "null", "-")
    def value(label):
        found = re.search(label + r":\s+([-\d.]+|[-+]?inf)\b", log)
        if not found:
            raise SystemExit(f"FFmpeg did not report {label}")
        return float(found[1])
    return value("I"), value("Peak"), value("Number of samples") / 48000


def master(source, output, title=None):
    if source.suffix.lower() != ".wav" or output.suffix.lower() != ".mp3":
        raise SystemExit("Expected IN.wav OUT.mp3")
    if output.exists():
        raise SystemExit(f"Output already exists: {output}")
    initial, _, duration = measure(source, VOICE)
    if initial <= -70:
        raise SystemExit("No measurable speech loudness")
    gain, ceiling = TARGET - initial, -2.4
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        candidate = Path(tmp) / "check.mp3"
        for _ in range(3):
            filters = (f"aresample=48000,{VOICE},volume={gain}dB,aresample=192000,"
                       f"alimiter=limit={10 ** (ceiling / 20)}:attack=5:release=90:"
                       "level=0:latency=1,aresample=48000")
            tags = ["-metadata", "title=" + title] if title else []
            ffmpeg(source, filters, "-map_metadata", "-1", *tags, "-c:a", "libmp3lame",
                   "-b:a", "160k", "-joint_stereo", "1", "-y", str(candidate))
            loudness, peak, seconds = measure(candidate)
            print(f"{loudness:.1f} LUFS, {peak:.1f} dBTP, {duration:.3f} -> {seconds:.3f} s")
            if abs(seconds - duration) > 0.01:
                raise SystemExit("Unexpected change in decoded duration")
            # Leave margin for the meter's 0.1 dB rounding and MP3 overshoot.
            if peak <= -1.6 and abs(loudness - TARGET) <= 0.3:
                with candidate.open("rb") as src, output.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
                return
            gain += TARGET - loudness
            ceiling -= max(0, peak + 1.8)
    raise SystemExit("Could not meet loudness and peak limits after MP3 encoding")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--title")
    args = parser.parse_args()
    master(args.input, args.output, args.title)
