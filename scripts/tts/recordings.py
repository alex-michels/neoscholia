"""Stage Russian MP3 masters of Zacher I for publication. No uploads or deletions."""
import argparse
import hashlib
import json
import math
import re
import shutil
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "src" / "_data"
ENGINE = "Gemini 3.8 Flash TTS"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def audio_digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def duration(path):
    """Decode the audio stream, excluding MP3 encoder padding and trailing tags."""
    probe = subprocess.run([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-format_whitelist", "mp3",
        "-select_streams", "a:0", "-show_frames", "-show_entries",
        "stream=codec_name,sample_rate,duration:frame=nb_samples", "-of", "json", "-i", str(path),
    ], capture_output=True, encoding="utf-8", errors="replace")
    if probe.returncode or probe.stderr.strip():
        raise ValueError(f"{path.name}: ffprobe failed: {probe.stderr.strip()[:400]}")
    try:
        report = json.loads(probe.stdout)
        stream, = report["streams"]
        seconds = sum(int(f["nb_samples"]) for f in report["frames"]) / int(stream["sample_rate"])
        declared = float(stream["duration"])
    except (ValueError, KeyError, TypeError, ZeroDivisionError) as error:
        raise ValueError(f"{path.name}: cannot read MP3 duration") from error
    if (stream["codec_name"] != "mp3" or not math.isfinite(declared) or declared <= 0
            or round(seconds, 1) <= 0 or abs(seconds - declared) > 0.25):
        raise ValueError(f"{path.name}: invalid MP3 or inconsistent duration ({seconds:.2f} vs {declared}s)")
    return round(seconds, 1)


def prepare(folder, chapters):
    folder = folder.resolve(strict=True)
    output = folder / "publish"
    if (not folder.is_dir() or output.resolve() != output
            or any(output.is_relative_to(ROOT / part) for part in ("src", "site", ".git"))):
        raise ValueError("Use a separate local folder for the masters and publish/ output")

    text = read_json(DATA / "texts/zacher-1.json")["chapters"]
    russian = {str(c["chapter"]): c["ru"] for c in text}
    if len(text) != 38 or len(russian) != 38:
        raise ValueError("Expected 38 distinct chapter numbers in the translation")
    selected = [s.strip() for s in chapters.split(",")] if chapters is not None else list(russian)
    if len(selected) != len(set(selected)) or set(selected) - russian.keys():
        raise ValueError("--chapters must list distinct chapter numbers from zacher-1.json")
    missing = [f"ru-c{n}.mp3" for n in selected if not (folder / f"ru-c{n}.mp3").is_file()]
    if missing:
        raise ValueError("Missing MP3 masters: " + ", ".join(missing))

    manifest = read_json(DATA / "audio/zacher-1.json")
    release = read_json(DATA / "site.json")["repo"].rstrip("/") + "/releases/download/audio-zacher-1/"
    entries = manifest["ru"]
    copies = []
    replaced = []
    for n in sorted(selected, key=int):
        source = folder / f"ru-c{n}.mp3"
        seconds = duration(source)
        text_hash = hashlib.sha1(russian[n].encode("utf-8")).hexdigest()[:10]
        digest = audio_digest(source)
        name = f"ru-c{n}-{text_hash}-{digest[:10]}.mp3"
        url = release + name
        previous = entries.get(n, {}).get("url")
        if previous == url:
            continue
        if previous:
            old = previous.removeprefix(release)
            if old == previous or not re.fullmatch(rf"ru-c{n}-[0-9a-f]{{10}}(?:-[0-9a-f]{{10}})?\.mp3", old):
                raise ValueError(f"Unexpected previous release asset for chapter {n}")
            replaced.append(old)
        destination = output / name
        if destination.exists():
            if audio_digest(destination) != digest:
                raise ValueError(f"A different file already exists at {destination}")
        else:
            copies.append((source, destination))
        entries[n] = {"url": url, "hash": text_hash, "seconds": seconds, "engine": ENGINE}

    if entries.keys() != russian.keys():
        raise ValueError("The resulting Russian manifest must cover all 38 chapters")
    if all(entry.get("engine") == ENGINE for entry in entries.values()):
        manifest["voices"]["ru"] = {
            "engine": ENGINE, "narrator": "Enzo", "male": "Achird", "female": "Sami"
        }

    # Never nominate a file referenced by the proposed manifest, even on a repeated run.
    active = {entry["url"].split("/")[-1] for lang in ("ru", "en") for entry in manifest[lang].values()}
    replaced = [name for name in replaced if name not in active]
    output.mkdir(exist_ok=True)
    for source, destination in copies:
        with source.open("rb") as src, destination.open("xb") as dst:
            shutil.copyfileobj(src, dst)
    for name, data in (("zacher-1.json", manifest), ("replaced.json", replaced)):
        target = output / name
        if target.is_symlink() or (target.exists() and target.stat().st_nlink != 1):
            raise ValueError(f"Refusing to overwrite a linked file: {target}")
        target.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"{output}: {len(selected)} checked, {len(copies)} copied, {len(replaced)} replaced")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, help="directory with ru-c<number>.mp3 masters")
    parser.add_argument("--chapters", help="comma-separated subset, e.g. 1,2 (default: all 38)")
    args = parser.parse_args()
    try:
        prepare(args.folder, args.chapters)
    except (OSError, ValueError, KeyError) as error:
        parser.error(str(error))
