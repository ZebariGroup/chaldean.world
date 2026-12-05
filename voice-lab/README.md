# Chaldean World — Custom Sureth AI Voice Lab

Train the world's first dedicated **Chaldean (Sureth) AI Voice Model** on your own GPU (**$0 cloud compute**, **$0/month runtime**).

## Hardware Guide
- **This PC (`RTX 4070 Laptop · 8 GB VRAM`)**: Great for dataset preparation (`prepare_dataset.py`), fetching open Sureth text (`fetch_public_sureth_text.py`), and running fast TTS inference once trained.
- **VPN PC (`Blackwell RTX PRO 4000 · 24 GB VRAM`)**: Ideal for **F5-TTS fine-tuning**! 24 GB VRAM comfortably trains `F5TTS_v1_Base` (full fine-tune or LoRA) on 30–60+ minutes of clean Sureth audio in a few hours.

---

## Step 1: Collect Authentic Sureth Audio (100% Consented)

### Reality of Public-Domain Sureth Audio (as of 2026)
- **Mozilla Common Voice**: `0` recorded hours of Syriac/Chaldean.
- **Meta MMS-TTS**: Supports `cld`/`aii` for language detection only (no TTS).
- **Hugging Face NENA Speech (`mnazari/urmi-assyrian-voice` & `nena_speech`)**: Currently gated/private—you can email researcher Matthew Nazari (`matthewnazari@college.harvard.edu`) or Cambridge NENA (`webmaster@ames.cam.ac.uk`) to request community access for Chaldean World.
- **Open-Licensed Sureth TEXT (Available right now!)**:
  - **Google SMOL (`google/smol` → `gatitos__en_aii`)**: 3,717 verified English ↔ Sureth pairs.
  - **Cambridge NENA Corpus (`CambridgeSemiticsLab/nena_corpus`, CC BY 4.0)**: Rich Nineveh Plains / Alqosh / Qaraqosh / Barwar texts.

### Why Recording Your Parents (~1 Hour) Is Pure Gold
1. **First 25–30 minutes**: Recording your 702 dictionary words + 90 phrasebook phrases directly in Chaldean World's **`/studio`** gives the app **100% real human audio** for every single word—zero AI artifacts!
2. **Next 30–60 minutes**: Recording natural Sureth sentences (using the **AI Voice Training** tab in `/studio` or reading short stories cleanly) gives you **500–800 clean single-speaker clips**—everything needed to fine-tune **F5-TTS** so it speaks *brand-new* Sureth sentences in your parents' voice!

### Recording Tips for Studio-Grade AI Quality
- Quiet room (no TV, fans, or echo—a bedroom or closet works wonders).
- Keep the microphone ~6–8 inches away, consistent volume.
- Speak naturally in **one consistent Chaldean dialect** per voice model (e.g., Mom = Voice 1, Dad = Voice 2—don't mix two different speakers into a single single-speaker fine-tune unless labeled separately!).
- Aim for clips between **2 and 12 seconds** each.

---

## Step 2: Set Up Python Environment (On Your 24 GB Blackwell PC)

```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1

# Install PyTorch matching your CUDA driver (Blackwell requires CUDA 12.8+):
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu128

# Install F5-TTS + audio processing tools:
pip install -r voice-lab/requirements.txt
```

---

## Step 3: Download Open Sureth Text (Optional Lexicon & Prompt Expansion)

```bash
python voice-lab/fetch_public_sureth_text.py
```

Saves verified open Sureth text into `voice-lab/data/public_text/` for expanding recording prompts and powering your future local English ↔ Sureth translation model.

---

## Step 4: Prepare Your Recordings into an F5-TTS Dataset

Place your raw exported recordings + `transcripts.csv` (`filename|sureth_text`) inside `voice-lab/raw_audio/`, then run:

```bash
python voice-lab/prepare_dataset.py --input voice-lab/raw_audio --output voice-lab/dataset
```

This automatically:
- Resamples every clip to **24 kHz, 16-bit mono WAV**
- Trims dead leading/trailing silence
- Normalizes loudness to **-1 dBFS**
- Verifies transcripts and writes `voice-lab/dataset/metadata.csv` (`wavs/clip.wav|transcript`)

---

## Step 5: Fine-Tune F5-TTS on Your 24 GB Blackwell GPU

F5-TTS includes a clean Gradio fine-tuning UI **and** CLI:

```bash
# Option A: Visual Fine-Tuning Dashboard (easiest!)
f5-tts_finetune-gradio

# Option B: Command-line fine-tuning on F5TTS_v1_Base
# 1) Prepare Arrow dataset + char vocab from voice-lab/dataset
# 2) Fine-tune with bf16, lr=1e-5, batch_size_per_gpu=3200 frames, save every 500 steps
f5-tts_finetune-cli \
  --exp_name F5TTS_v1_Base \
  --dataset_name chaldean_sureth \
  --learning_rate 1e-5 \
  --batch_size_per_gpu 3200 \
  --max_samples 64 \
  --epochs 200 \
  --num_warmup_updates 100 \
  --save_per_updates 500 \
  --finetune
```

Listen to validation samples every 500–1,000 steps; on 1 hour of clean audio, clear Sureth pronunciation typically emerges within **2–6 hours** on a 24 GB Blackwell GPU.

---

## Step 6: Batch-Synthesize Any Missing Words for Chaldean World ($0/Month Runtime!)

Once your custom Sureth checkpoint sounds awesome, synthesize static `.mp3` files offline straight into `public/audio/` (skipping any word that already has a direct human recording!):

```bash
python voice-lab/synthesize_dictionary.py \
  --checkpoint path/to/your_sureth_model.pt \
  --ref-audio voice-lab/dataset/wavs/ref_001.wav \
  --ref-text "Shlamalokh, dakhiwit? Bshina w-shlama."
```

---

## Connecting "The Brain" (Asking in English → Spoken Sureth Answer)
A TTS model is **the voice (mouth)**—it turns Sureth text into authentic speech. To let users ask *"How do you say 'The food is delicious' in Sureth?"* and hear the answer:
1. **Free Instant Path**: Chaldean World's built-in **Translator & Phrasebook** maps English → gendered Sureth text → plays your custom Sureth voice!
2. **Full Conversational AI Path (On Your 24 GB Blackwell PC)**: Run a free local LLM (e.g., **Qwen 2.5 / Gemma 3** via Ollama) grounded with your 702-word dictionary + Google SMOL 3,717 Sureth pairs + Cambridge NENA corpus, and pipe its Sureth response directly into your fine-tuned F5-TTS model!
