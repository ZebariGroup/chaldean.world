#!/usr/bin/env python3
"""
Chaldean World — Direct Cloud-to-GPU Dataset Puller

Run this directly on your 24 GB Blackwell GPU PC!
It downloads every recording your parents made on their phones straight from
Supabase Cloud Storage, resamples them to 24 kHz 16-bit mono WAV, trims dead
silence, normalizes loudness to -1 dBFS, and outputs an F5-TTS-ready dataset:

  voice-lab/dataset/<speaker>/
    wavs/sureth_00001.wav
    wavs/sureth_00002.wav
    metadata.csv              (wavs/sureth_00001.wav|Shlamalokh, dakhiwit?)
    speaker_profile.json      (village, dialect, localization questionnaire)
    idioms_and_sayings.json   (all recorded proverbs & cultural notes)

Requirements:
  Set SUPABASE_URL and SUPABASE_ANON_KEY in .env.local (or environment)
  pip install requests librosa soundfile numpy

Usage:
  python voice-lab/pull_cloud_dataset.py --speaker baba
  python voice-lab/pull_cloud_dataset.py --speaker yima
  python voice-lab/pull_cloud_dataset.py --all
"""

import argparse
import csv
import json
import os
import re
import tempfile
from pathlib import Path
from urllib.parse import quote

import librosa
import numpy as np
import requests
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
TARGET_SR = 24000
PEAK_DBFS = -1.0


def load_env():
    for fname in (".env.local", ".env"):
        p = ROOT / fname
        if not p.exists():
            continue
        for line in p.read_text(encoding="utf-8-sig").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            os.environ.setdefault(k, v)


def normalize_peak(audio: np.ndarray, target_dbfs: float = PEAK_DBFS) -> np.ndarray:
    peak = float(np.max(np.abs(audio)))
    if peak < 1e-6:
        return audio
    return audio * (10 ** (target_dbfs / 20.0) / peak)


def clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip())


def rest_get(base_url: str, api_key: str, table: str, params: dict) -> list:
    headers = {
        "apikey": api_key,
        "Authorization": f"Bearer {api_key}",
    }
    resp = requests.get(f"{base_url}/rest/v1/{table}", headers=headers, params=params, timeout=30)
    resp.raise_for_status()
    return resp.json()


def process_audio_url(url: str, out_wav: Path, trim_db: int = 32) -> float:
    resp = requests.get(url, timeout=60)
    resp.raise_for_status()
    suffix = Path(url.split("?")[0]).suffix or ".webm"
    with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
        tmp.write(resp.content)
        tmp_path = Path(tmp.name)

    try:
        audio, _ = librosa.load(str(tmp_path), sr=TARGET_SR, mono=True)
        audio, _ = librosa.effects.trim(audio, top_db=trim_db)
        pad = np.zeros(int(TARGET_SR * 0.08), dtype=np.float32)
        audio = np.concatenate([pad, audio, pad])
        audio = normalize_peak(audio, PEAK_DBFS)
        sf.write(str(out_wav), audio, TARGET_SR, subtype="PCM_16")
        return len(audio) / TARGET_SR
    finally:
        if tmp_path.exists():
            tmp_path.unlink()


def main():
    load_env()
    parser = argparse.ArgumentParser(description="Pull Chaldean parent recordings from Supabase to GPU dataset")
    parser.add_argument("--speaker", help="Speaker key to pull (e.g., baba, yima)")
    parser.add_argument("--dialect", help="Filter by specific dialect (e.g. 'Tel Keppe', 'Alqosh')")
    parser.add_argument("--verified-only", action="store_true", help="Only pull community-verified recordings (upvotes >= 2, flags == 0)")
    parser.add_argument("--all", action="store_true", help="Pull all speakers separately")
    parser.add_argument("--output", default=str(ROOT / "voice-lab" / "dataset"), help="Output base folder")
    parser.add_argument("--trim-db", type=int, default=32)
    args = parser.parse_args()

    base_url = (os.environ.get("SUPABASE_URL") or os.environ.get("VITE_SUPABASE_URL") or "").rstrip("/")
    api_key = os.environ.get("SUPABASE_ANON_KEY") or os.environ.get("VITE_SUPABASE_ANON_KEY") or ""
    if not base_url or not api_key:
        raise SystemExit("Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local first!")

    profiles = rest_get(base_url, api_key, "speaker_profiles", {"select": "*"})
    profile_by_key = {p["speaker_key"]: p for p in profiles}

    if args.speaker:
        speaker_keys = [args.speaker.lower()]
    elif args.all:
        rec_speakers = rest_get(base_url, api_key, "training_recordings", {"select": "speaker_key"})
        speaker_keys = sorted(set(profile_by_key.keys()) | {r["speaker_key"] for r in rec_speakers})
    else:
        print("Available speakers in cloud:", list(profile_by_key.keys()) or "(none yet)")
        raise SystemExit("Pass --speaker <key> (e.g. --speaker baba), --dialect <name>, or --all")

    for spk in speaker_keys:
        out_dir = Path(args.output) / spk
        wavs_dir = out_dir / "wavs"
        idioms_dir = out_dir / "idioms_audio"
        wavs_dir.mkdir(parents=True, exist_ok=True)
        idioms_dir.mkdir(parents=True, exist_ok=True)

        if spk in profile_by_key:
            (out_dir / "speaker_profile.json").write_text(
                json.dumps(profile_by_key[spk], ensure_ascii=False, indent=2), encoding="utf-8"
            )

        query_params = {
            "select": "*",
            "speaker_key": f"eq.{spk}",
            "order": "created_at.asc",
        }
        if args.dialect:
            query_params["dialect"] = f"eq.{args.dialect}"
        if args.verified_only:
            query_params["status"] = "eq.verified"

        recordings = rest_get(base_url, api_key, "training_recordings", query_params)
        idioms = rest_get(
            base_url,
            api_key,
            "custom_idioms",
            {"select": "*", "speaker_key": f"eq.{spk}", "order": "created_at.asc"},
        )

        print(f"\n=== Speaker: {spk} ({len(recordings)} clips, {len(idioms)} idioms/sayings) ===")
        meta_rows = []
        total_sec = 0.0

        for idx, rec in enumerate(recordings, start=1):
            text = clean_text(rec.get("sureth_text", ""))
            url = rec.get("public_url")
            if not url or not text:
                continue
            wav_name = f"{spk}_{idx:05d}.wav"
            try:
                dur = process_audio_url(url, wavs_dir / wav_name, trim_db=args.trim_db)
                if 0.5 <= dur <= 15.0:
                    meta_rows.append((f"wavs/{wav_name}", text))
                    total_sec += dur
                    print(f"  [{idx}/{len(recordings)}] {wav_name} ({dur:.1f}s) | {text}")
                else:
                    print(f"  [ARCHIVE ONLY] {wav_name} ({dur:.1f}s — longer than 15s F5-TTS clip window)")
            except Exception as exc:
                print(f"  [ERR] {rec.get('prompt_id')}: {exc}")

        with (out_dir / "metadata.csv").open("w", encoding="utf-8", newline="") as f:
            writer = csv.writer(f, delimiter="|")
            writer.writerows(meta_rows)

        # Archive all Dad's / Mom's sayings & idioms cleanly
        idiom_archive = []
        for idx, idiom in enumerate(idioms, start=1):
            wav_name = f"idiom_{idx:04d}.wav"
            try:
                dur = process_audio_url(idiom["public_url"], idioms_dir / wav_name, trim_db=args.trim_db)
                idiom_archive.append({**idiom, "local_wav": f"idioms_audio/{wav_name}", "duration_sec": round(dur, 2)})
                print(f"  [IDIOM {idx}] {idiom.get('title')} ({dur:.1f}s)")
            except Exception as exc:
                print(f"  [ERR IDIOM] {idiom.get('title')}: {exc}")

        (out_dir / "idioms_and_sayings.json").write_text(
            json.dumps(idiom_archive, ensure_ascii=False, indent=2), encoding="utf-8"
        )

        print(f"Done for {spk}: {len(meta_rows)} F5-TTS clips ({total_sec / 60:.1f} min) -> {out_dir}")


if __name__ == "__main__":
    main()
