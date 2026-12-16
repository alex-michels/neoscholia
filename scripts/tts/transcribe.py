"""Batch a local actor recording session. No audio or text is uploaded.

python scripts/tts/transcribe.py BOOK [--watch 600] [--model faster-whisper-base]

BOOK contains takes/NAME.json, raw/NAME.wav and a local CTranslate2 model.
Install faster-whisper in this interpreter or in BOOK/recognizer. The optional
--watch argument sets a time window in seconds for new files to arrive.
Without it, run once. Reuse words/NAME.json when the WAV hasn't changed.
Delete the corresponding split/NAME-qc.json to repeat a manual alignment.
"""
import argparse
import json
import os
from pathlib import Path
import sys
import time
import wave

from align import split


def load_model(book, name):
    folder = book / name
    for key in ("config.json", "model.bin", "tokenizer.json"):
        if not (folder / key).is_file():
            raise FileNotFoundError(f"Local model file missing: {folder / key}")
    sys.path.insert(0, str(book / "recognizer"))
    os.environ.update(HF_HUB_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
                      OMP_NUM_THREADS="3", OPENBLAS_NUM_THREADS="1")
    from faster_whisper import WhisperModel
    return WhisperModel(str(folder), device="cpu", compute_type="int8",
                        cpu_threads=3, num_workers=1, local_files_only=True)


def recognize(model, wav):
    # Read the known PCM format directly, independent of PyAV's version.
    # Resample only the ASR input. All cuts use the original 24 kHz samples.
    import numpy as np
    with wave.open(str(wav), "rb") as source:
        if (source.getframerate(), source.getnchannels(), source.getsampwidth()) != (24000, 1, 2):
            raise ValueError("Expected 24 kHz mono 16-bit PCM WAV")
        samples = np.frombuffer(source.readframes(source.getnframes()), dtype="<i2")
    # 3:2 resampling with a windowed sinc low-pass filter, one convolution
    # per phase, no intermediate upsampled buffer or additional dependency.
    samples = samples.astype(np.float32) / 32768
    audio = np.empty((len(samples) * 2 + 2) // 3, dtype=np.float32)
    if len(samples) < 33:
        raise ValueError("Recording too short")
    for phase in (0, 1):
        x = np.arange(-16, 17) + phase / 2
        h = np.sinc(0.625 * x) * np.hamming(len(x))
        audio[phase::2] = np.convolve(samples, (h / h.sum()).astype(np.float32),
                                      mode="same")[phase::3]
    segments, info = model.transcribe(audio, language="ru", word_timestamps=True,
                                      beam_size=1, temperature=0, condition_on_previous_text=False)
    rows, last = [], 0
    for segment in segments:
        rows.extend({"word": w.word.strip(), "start": w.start, "end": w.end}
                    for w in segment.words or [] if w.word.strip())
        if segment.end - last >= 25:
            print(f"{wav.stem}: {segment.end:.0f}/{info.duration:.0f} seconds", flush=True)
            last = segment.end
    return rows


def save_words(output, rows):
    tmp = output.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(output)
    print(f"{output.stem}: {len(rows)} ASR words", flush=True)


def batch(book, model, watch):
    for part in ("raw", "words", "split"):
        (book / part).mkdir(parents=True, exist_ok=True)
    recognizer, failed = None, {}
    deadline = time.monotonic() + watch
    processed = 0
    while True:
        for wav in sorted((book / "raw").glob("*.wav"), key=lambda f: f.stat().st_mtime):
            name = wav.stem
            take = book / "takes" / f"{name}.json"
            words = book / "words" / f"{name}.json"
            qc = book / "split" / f"{name}-qc.json"
            if not take.is_file():
                continue
            stamp = wav.stat().st_mtime_ns
            version = max(stamp, take.stat().st_mtime_ns)
            if words.exists():
                version = max(version, words.stat().st_mtime_ns)
            if qc.exists() and qc.stat().st_mtime_ns >= version:
                continue
            if failed.get(name) == version:
                continue
            # Do not open a file while it is still being copied to raw/.
            if time.time() - wav.stat().st_mtime < 2:
                time.sleep(2)
                if wav.stat().st_mtime_ns != stamp:
                    continue
            needs_asr = not words.exists() or words.stat().st_mtime_ns < stamp
            if needs_asr and recognizer is None:
                recognizer = load_model(book, model)
            print(f"{name}: {'transcribing' if needs_asr else 'reusing words'}", flush=True)
            started = time.monotonic()
            try:
                if needs_asr:
                    rows = recognize(recognizer, wav)
                    if wav.stat().st_mtime_ns != stamp:
                        print(f"{name}: file changed, retry on next pass", flush=True)
                        continue
                    save_words(words, rows)
                report = split(take, wav, words, book / "split")
            except Exception as exc:
                failed[name] = max(version, words.stat().st_mtime_ns if words.exists() else 0)
                print(f"{name}: {exc}", file=sys.stderr, flush=True)
                continue
            failed.pop(name, None)
            processed += 1
            print(f"{name}: {len(report['lines'])} lines, {time.monotonic() - started:.1f}s, "
                  f"review {report['issues']}", flush=True)
        if time.monotonic() >= deadline:
            break
        time.sleep(min(4, max(0, deadline - time.monotonic())))
    print(f"Processed {processed} takes. Failed: {list(failed)}")
    return 1 if failed else 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("book", type=Path)
    parser.add_argument("--model", default="faster-whisper-base")
    parser.add_argument("--watch", type=int, default=0, metavar="SECONDS")
    sys.exit(batch(**vars(parser.parse_args())))
