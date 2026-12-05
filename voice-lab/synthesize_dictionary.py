#!/usr/bin/env python3
"""
Batch-synthesizes all dictionary words & phrasebook variants in Chaldean World
using YOUR custom fine-tuned Sureth F5-TTS model, saving static MP3 files into
public/audio/ and updating public/audio/manifest.json ($0/month runtime!).

Usage:
  python voice-lab/synthesize_dictionary.py \
    --checkpoint path/to/sureth_model.pt \
    --ref-audio voice-lab/dataset/wavs/sureth_00001.wav \
    --ref-text "Shlamalokh, dakhiwit? Bshina w-shlama." \
    --voice-label "Custom Sureth Voice"
"""

import argparse
import json
import re
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_PATH = AUDIO_DIR / "manifest.json"


def load_dictionary():
    src = (ROOT / "src" / "data" / "dictionary.ts").read_text(encoding="utf-8")
    marker = "export const dictionaryData: DictionaryWord[] = "
    start = src.index(marker) + len(marker)
    end = src.index("];\n\nexport const dictionaryById", start)
    return json.loads(src[start : end + 1])


def load_phrases():
    src = (ROOT / "src" / "data" / "phrases.ts").read_text(encoding="utf-8")
    items = []
    for block in src.split("\n  {\n    id: '")[1:]:
        pid = block.split("'", 1)[0]
        for key in ("neutral", "toMale", "toFemale", "toGroup"):
            m = re.search(
                rf"{key}:\s*\{{\s*word:\s*(?:'([^']+)'|\"([^\"]+)\"),\s*phonetic:\s*'([^']+)'",
                block,
            )
            if m:
                items.append({"id": f"{pid}-{key}", "word": m.group(1) or m.group(2), "phonetic": m.group(3)})
    return items


def main():
    parser = argparse.ArgumentParser(description="Generate static MP3s from your custom Sureth F5-TTS model")
    parser.add_argument("--checkpoint", required=True, help="Path to fine-tuned F5-TTS .pt/.safetensors checkpoint")
    parser.add_argument("--vocab", default="", help="Optional custom vocab.txt path")
    parser.add_argument("--ref-audio", required=True, help="5-10s clean reference WAV of the Sureth speaker")
    parser.add_argument("--ref-text", required=True, help="Exact Sureth transcript of --ref-audio")
    parser.add_argument("--voice-label", default="Chaldean World Sureth AI", help="Voice label in manifest")
    parser.add_argument("--force", action="store_true", help="Overwrite existing MP3s")
    args = parser.parse_args()

    from f5_tts.api import F5TTS
    from pydub import AudioSegment

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    manifest = (
        json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        if MANIFEST_PATH.exists()
        else {"generatedAt": None, "model": "custom-sureth-f5tts", "voice": args.voice_label, "files": {}}
    )

    tts = F5TTS(
        model="F5TTS_v1_Base",
        ckpt_file=args.checkpoint,
        vocab_file=args.vocab or None,
    )

    entries = load_dictionary() + load_phrases()
    tmp_wav = ROOT / "voice-lab" / "_tmp_synth.wav"

    print(f"Synthesizing {len(entries)} Sureth entries with custom F5-TTS model...")
    for idx, entry in enumerate(entries, start=1):
        out_mp3 = AUDIO_DIR / f"{entry['id']}.mp3"
        if out_mp3.exists() and not args.force:
            continue

        tts.infer(
            ref_file=args.ref_audio,
            ref_text=args.ref_text,
            gen_text=entry["word"],
            file_wave=str(tmp_wav),
        )
        AudioSegment.from_wav(str(tmp_wav)).export(str(out_mp3), format="mp3", bitrate="96k")

        now = datetime.now(timezone.utc).isoformat()
        manifest["files"][entry["id"]] = {
            "url": f"/audio/{entry['id']}.mp3",
            "voice": args.voice_label,
            "generatedAt": now,
        }
        manifest["generatedAt"] = now
        manifest["model"] = "custom-sureth-f5tts"
        manifest["voice"] = args.voice_label
        MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"[{idx}/{len(entries)}] {entry['word']} -> {out_mp3.name}")

    if tmp_wav.exists():
        tmp_wav.unlink()
    print("All audio files generated cleanly!")


if __name__ == "__main__":
    main()
