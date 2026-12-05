#!/usr/bin/env python3
"""
Chaldean World — Voice Dataset Preprocessor for F5-TTS

Converts raw recordings (.wav, .webm, .m4a, .mp3, .ogg) exported from /studio
or recorded on a phone/mic into a clean, normalized 24 kHz 16-bit mono WAV
dataset with metadata.csv ready for F5-TTS fine-tuning.

Expected input layout:
  raw_audio/
    transcripts.csv   # pipe-separated: filename|Sureth transcript
    clip_001.webm
    clip_002.wav
    ...

Usage:
  python voice-lab/prepare_dataset.py --input voice-lab/raw_audio --output voice-lab/dataset
"""

import argparse
import csv
import re
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf

TARGET_SR = 24000
MIN_DURATION_SEC = 0.6
MAX_DURATION_SEC = 14.5
PEAK_DBFS = -1.0


def normalize_peak(audio: np.ndarray, target_dbfs: float = PEAK_DBFS) -> np.ndarray:
    peak = np.max(np.abs(audio))
    if peak < 1e-6:
        return audio
    target_amp = 10 ** (target_dbfs / 20.0)
    return audio * (target_amp / peak)


def clean_transcript(text: str) -> str:
    text = text.strip()
    text = re.sub(r"\s+", " ", text)
    return text


def main():
    parser = argparse.ArgumentParser(description="Prepare Sureth audio dataset for F5-TTS")
    parser.add_argument("--input", required=True, help="Folder containing raw audio + transcripts.csv")
    parser.add_argument("--output", required=True, help="Output dataset directory")
    parser.add_argument("--trim-db", type=int, default=32, help="Silence trim threshold in dB (default: 32)")
    args = parser.parse_args()

    in_dir = Path(args.input)
    out_dir = Path(args.output)
    wavs_dir = out_dir / "wavs"
    wavs_dir.mkdir(parents=True, exist_ok=True)

    manifest_csv = in_dir / "transcripts.csv"
    if not manifest_csv.exists():
        raise FileNotFoundError(
            f"Could not find {manifest_csv}. Create a pipe-separated file: filename|Sureth transcript"
        )

    rows = []
    skipped = 0
    total_seconds = 0.0

    with manifest_csv.open("r", encoding="utf-8-sig") as f:
        reader = csv.reader(f, delimiter="|")
        for idx, parts in enumerate(reader, start=1):
            if not parts or len(parts) < 2:
                continue
            raw_name, transcript = parts[0].strip(), clean_transcript(parts[1])
            if raw_name.lower() == "filename" or not transcript:
                continue

            src_path = in_dir / raw_name
            if not src_path.exists():
                print(f"[SKIP] Missing audio file: {src_path}")
                skipped += 1
                continue

            try:
                audio, _ = librosa.load(str(src_path), sr=TARGET_SR, mono=True)
                audio, _ = librosa.effects.trim(audio, top_db=args.trim_db)

                # Add 80ms clean breathing padding at start/end so plosives aren't clipped
                pad = np.zeros(int(TARGET_SR * 0.08), dtype=np.float32)
                audio = np.concatenate([pad, audio, pad])
                audio = normalize_peak(audio, PEAK_DBFS)

                duration = len(audio) / TARGET_SR
                if duration < MIN_DURATION_SEC or duration > MAX_DURATION_SEC:
                    print(f"[SKIP] {raw_name}: duration {duration:.2f}s outside {MIN_DURATION_SEC}-{MAX_DURATION_SEC}s")
                    skipped += 1
                    continue

                out_name = f"sureth_{idx:05d}.wav"
                sf.write(str(wavs_dir / out_name), audio, TARGET_SR, subtype="PCM_16")
                rows.append((f"wavs/{out_name}", transcript))
                total_seconds += duration
            except Exception as exc:
                print(f"[ERR] {raw_name}: {exc}")
                skipped += 1

    meta_path = out_dir / "metadata.csv"
    with meta_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, delimiter="|")
        for rel_wav, text in rows:
            writer.writerow([rel_wav, text])

    print("\n--- Dataset Preparation Complete ---")
    print(f"Kept clips    : {len(rows)}")
    print(f"Skipped clips : {skipped}")
    print(f"Total audio   : {total_seconds / 60:.2f} minutes ({total_seconds:.1f}s)")
    print(f"Metadata file : {meta_path}")
    print("Ready for F5-TTS fine-tuning!\n")


if __name__ == "__main__":
    main()
