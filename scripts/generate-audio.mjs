#!/usr/bin/env node
/**
 * Chaldean World — Pre-Generated Sureth Audio Builder
 *
 * Reads OPENAI_API_KEY securely from local .env.local (never logged, never committed).
 * Pre-generates static MP3 files into public/audio/<id>.mp3 and updates public/audio/manifest.json
 * so learners get instant, offline audio at $0.00 runtime cost.
 *
 * Usage:
 *   npm run audio:sample                # Generate 15 core Lesson 1-3 words + phrases (~$0.01) to audition quality
 *   npm run audio:all                   # Generate all 702 dictionary words + phrasebook variants (~$0.40 total)
 *   node scripts/generate-audio.mjs --voice=cedar --word=shlama-greeting --force
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const MANIFEST_PATH = path.join(AUDIO_DIR, 'manifest.json');

// Load .env.local or .env safely without printing secrets
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT, '.env.local'));
loadEnvFile(path.join(ROOT, '.env'));

const apiKey = process.env.OPENAI_API_KEY?.trim();
if (!apiKey) {
  console.error('\nMissing OPENAI_API_KEY!');
  console.error('Add this line to your gitignored .env.local file (do NOT paste it in chat):');
  console.error('  OPENAI_API_KEY=sk-your-key-here\n');
  process.exit(1);
}

// Parse CLI flags
const args = process.argv.slice(2);
const isSample = args.includes('--sample');
const force = args.includes('--force');
const voiceArg = args.find((a) => a.startsWith('--voice='))?.split('=')[1] || 'cedar';
const modelArg = args.find((a) => a.startsWith('--model='))?.split('=')[1] || 'gpt-4o-mini-tts';
const singleWord = args.find((a) => a.startsWith('--word='))?.split('=')[1] || null;
const limitArg = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] || 0);

// Parse dictionary entries cleanly from src/data/dictionary.ts
function loadDictionary() {
  const src = fs.readFileSync(path.join(ROOT, 'src', 'data', 'dictionary.ts'), 'utf8').replace(/\r\n/g, '\n');
  const marker = 'export const dictionaryData: DictionaryWord[] = ';
  const start = src.indexOf(marker);
  const bracketStart = start + marker.length;
  const endMarker = src.indexOf('];\n\nexport const dictionaryById', bracketStart);
  const jsonSlice = src.slice(bracketStart, endMarker + 1);
  return JSON.parse(jsonSlice);
}

// Parse phrase variants from src/data/phrases.ts using light regex extraction
function loadPhraseVariants() {
  const src = fs.readFileSync(path.join(ROOT, 'src', 'data', 'phrases.ts'), 'utf8').replace(/\r\n/g, '\n');
  const items = [];
  const phraseBlocks = src.split(/\n  \{\n    id:\s*'/).slice(1);
  for (const block of phraseBlocks) {
    const id = block.match(/^([^']+)'/)?.[1];
    const english = block.match(/english:\s*'([^']+)'/)?.[1] || '';
    if (!id) continue;
    for (const key of ['neutral', 'toMale', 'toFemale', 'toGroup']) {
      const m = block.match(
        new RegExp(
          `${key}:\\s*\\{\\s*word:\\s*(?:'([^']+)'|"([^"]+)"),\\s*phonetic:\\s*'([^']+)',\\s*script:\\s*'([^']*)'\\s*\\}`
        )
      );
      if (m) {
        items.push({
          id: `${id}-${key}`,
          word: m[1] || m[2],
          phonetic: m[3],
          script: m[4],
          translation: english,
          isPhrase: true,
        });
      }
    }
  }
  return items;
}

const SAMPLE_IDS = [
  'shlama-greeting',
  'shlamalokh-greeting',
  'shlamalakh-greeting',
  'bshina-greeting',
  'dakhiwit-greeting',
  'basima-phrase',
  'basimta-phrase',
  'tawdi-phrase',
  'baba-family',
  'yima-family',
  'lakhma-food',
  'mya-food',
  'chai-food',
  'phrase-how-are-you-toFemale',
  'phrase-food-delicious-toFemale',
];

function buildPronunciationInstructions(entry) {
  return [
    'You are a native Northern Iraqi Chaldean (Sureth / Northeastern Neo-Aramaic) language teacher.',
    'Pronounce ONLY the exact Sureth word or phrase given in the input—do not add English words, greetings, or explanations.',
    'Use authentic Mesopotamian Semitic phonetics: pure open vowels (a as in father, i as in machine, u as in flute, e as in bet, o as in more); pronounce "kh" as a smooth uvular fricative (like Arabic خ or Bach), lightly tap/roll "r", and pronounce "q" deep in the back of the palate.',
    `Syllable pronunciation guide: ${entry.phonetic}.`,
    entry.script ? `East Syriac script reference: ${entry.script}.` : '',
    'Speak clearly, warmly, and naturally at a steady teaching pace.',
  ]
    .filter(Boolean)
    .join(' ');
}

async function synthesizeClip(entry) {
  const response = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: modelArg,
      voice: voiceArg,
      input: entry.word,
      instructions: buildPronunciationInstructions(entry),
      response_format: 'mp3',
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI TTS HTTP ${response.status}: ${errText.slice(0, 300)}`);
  }

  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const manifest = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
    : { generatedAt: null, model: modelArg, voice: voiceArg, files: {} };

  const allEntries = [...loadDictionary(), ...loadPhraseVariants()];
  const byId = new Map(allEntries.map((e) => [e.id, e]));

  let targets = allEntries;
  if (singleWord) {
    const found = byId.get(singleWord) || allEntries.find((e) => e.word.toLowerCase() === singleWord.toLowerCase());
    if (!found) {
      console.error(`Word not found: ${singleWord}`);
      process.exit(1);
    }
    targets = [found];
  } else if (isSample) {
    targets = SAMPLE_IDS.map((id) => byId.get(id)).filter(Boolean);
  }

  if (limitArg > 0) {
    targets = targets.slice(0, limitArg);
  }

  const todo = targets.filter((entry) => {
    const outPath = path.join(AUDIO_DIR, `${entry.id}.mp3`);
    return force || !fs.existsSync(outPath);
  });

  console.log(`\nChaldean World Audio Generator`);
  console.log(`Model: ${modelArg} | Voice: ${voiceArg}`);
  console.log(`Selected: ${targets.length} | To generate: ${todo.length} (skipping ${targets.length - todo.length} existing)\n`);

  let generated = 0;
  let failed = 0;

  for (let i = 0; i < todo.length; i++) {
    const entry = todo[i];
    const outFile = `${entry.id}.mp3`;
    const outPath = path.join(AUDIO_DIR, outFile);

    try {
      process.stdout.write(`[${i + 1}/${todo.length}] ${entry.word} (${entry.phonetic}) ... `);
      const mp3Buffer = await synthesizeClip(entry);
      fs.writeFileSync(outPath, mp3Buffer);

      manifest.files[entry.id] = {
        url: `/audio/${outFile}`,
        voice: voiceArg,
        generatedAt: new Date().toISOString(),
      };
      manifest.generatedAt = new Date().toISOString();
      manifest.model = modelArg;
      manifest.voice = voiceArg;
      fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));

      generated++;
      console.log(`ok (${(mp3Buffer.length / 1024).toFixed(1)} KB)`);

      // Polite pacing to stay well inside OpenAI rate limits
      await new Promise((r) => setTimeout(r, 180));
    } catch (err) {
      failed++;
      console.log(`FAILED: ${err.message}`);
      // Back off on transient rate-limit errors
      if (String(err.message).includes('429')) {
        await new Promise((r) => setTimeout(r, 4000));
      }
    }
  }

  console.log(`\nDone! Generated: ${generated}, Failed: ${failed}, Total in manifest: ${Object.keys(manifest.files).length}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
