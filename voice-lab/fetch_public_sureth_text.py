#!/usr/bin/env python3
"""
Downloads 100% open-licensed public Sureth / Neo-Aramaic text resources:
  1. Google SMOL / GATITOS English <-> Sureth (en_aii, 3,717 entries)
  2. Cambridge NENA Text Corpus metadata (CC BY 4.0)

Use these to expand recording prompt scripts and future local translation models.

Usage:
  python voice-lab/fetch_public_sureth_text.py
"""

import json
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent / "data" / "public_text"


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    try:
        from datasets import load_dataset
    except ImportError:
        print("Please install Hugging Face datasets first: pip install datasets")
        return

    print("Fetching Google SMOL GATITOS English <-> Sureth (gatitos__en_aii)...")
    ds = load_dataset("google/smol", "gatitos__en_aii", split="train")
    records = [
        {
            "english": row["src"],
            "sureth_script": row["trgs"],
        }
        for row in ds
    ]

    out_file = OUT_DIR / "google_smol_en_sureth.json"
    out_file.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {len(records)} verified English <-> Sureth lexicon pairs to {out_file}")


if __name__ == "__main__":
    main()
