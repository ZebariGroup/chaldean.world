import { supabase } from './supabase';
import type { AudioRecording } from '../types';

const LOCAL_RECORDINGS_KEY = 'chaldean-v2-local-recordings';

interface PreGeneratedManifest {
  generatedAt: string | null;
  model: string | null;
  voice: string | null;
  files: Record<string, { url: string; voice?: string; generatedAt?: string }>;
}

// Layer 1: Authentic native human recordings (Supabase + local Studio previews)
let recordingsByWord: Record<string, AudioRecording[]> = {};
// Layer 2: Pre-generated static AI pronunciation MP3s (/audio/manifest.json)
let pregeneratedByWord: Record<string, { url: string; voice?: string }> = {};

let initialized = false;
let currentAudio: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribeAudioCatalog(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function loadLocalPreviewRecordings(): Record<string, AudioRecording[]> {
  try {
    const raw = localStorage.getItem(LOCAL_RECORDINGS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveLocalPreviewRecording(rec: AudioRecording) {
  try {
    const current = loadLocalPreviewRecordings();
    const list = current[rec.wordId] || [];
    current[rec.wordId] = [rec, ...list.filter((r) => r.id !== rec.id)];
    localStorage.setItem(LOCAL_RECORDINGS_KEY, JSON.stringify(current));
  } catch (err) {
    console.warn('Could not save local recording preview (storage limit):', err);
  }
}

/**
 * Loads:
 * 1) Native human recordings (local previews + Supabase approved recordings)
 * 2) Pre-generated static AI pronunciation manifest (/audio/manifest.json)
 */
export async function loadAudioCatalog(force = false): Promise<Record<string, AudioRecording[]>> {
  if (initialized && !force) return recordingsByWord;
  initialized = true;

  const combined: Record<string, AudioRecording[]> = loadLocalPreviewRecordings();

  // Fetch static pre-generated AI audio manifest
  try {
    const res = await fetch('/audio/manifest.json', { cache: 'no-cache' });
    if (res.ok) {
      const manifest = (await res.json()) as PreGeneratedManifest;
      pregeneratedByWord = manifest.files || {};
    }
  } catch {
    // offline or manifest absent
  }

  // Fetch approved native speaker recordings from Supabase
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('audio_recordings')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (!error && data) {
        for (const row of data) {
          const rec: AudioRecording = {
            id: row.id,
            wordId: row.word_id,
            speakerName: row.speaker_name,
            dialect: row.dialect,
            gender: row.gender,
            storagePath: row.storage_path,
            publicUrl: row.public_url,
            status: row.status,
            recordedBy: row.recorded_by,
            createdAt: row.created_at,
          };
          if (!combined[rec.wordId]) combined[rec.wordId] = [];
          combined[rec.wordId].push(rec);
        }
      }
    } catch (err) {
      console.warn('Audio catalog fetch skipped (offline):', err);
    }
  }

  recordingsByWord = combined;
  notify();
  return recordingsByWord;
}

export function getRecordingsForWord(wordId?: string): AudioRecording[] {
  if (!wordId) return [];
  return recordingsByWord[wordId] || [];
}

export function getPreGeneratedAudio(wordId?: string): { url: string; voice?: string } | null {
  if (!wordId) return null;
  return pregeneratedByWord[wordId] || null;
}

export function getAudioSourceKind(wordId?: string): 'native' | 'ai' | 'none' {
  if (getRecordingsForWord(wordId).length > 0) return 'native';
  if (getPreGeneratedAudio(wordId)) return 'ai';
  return 'none';
}

export function getRecordedWordIds(): string[] {
  return Object.keys(recordingsByWord).filter((k) => (recordingsByWord[k]?.length ?? 0) > 0);
}

export function getAllPlayableWordIds(): string[] {
  return Array.from(new Set([...getRecordedWordIds(), ...Object.keys(pregeneratedByWord)]));
}

export function stopPlayback() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export interface PlayPronunciationOptions {
  wordId?: string;
  fallbackText?: string;
  slow?: boolean;
  allowFallbackTts?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

/**
 * 3-Layer Audio Playback:
 * 1. Native human recording (highest priority — Supabase or Studio preview)
 * 2. Pre-generated AI pronunciation MP3 (/audio/<id>.mp3 — instant, offline, $0 runtime)
 * 3. Optional browser speech fallback (only when explicitly enabled in Settings)
 */
export function playPronunciation(options: PlayPronunciationOptions): 'native' | 'ai' | 'tts' | 'none' {
  stopPlayback();

  const recordings = getRecordingsForWord(options.wordId);
  const pregen = getPreGeneratedAudio(options.wordId);

  const audioUrl = recordings.length > 0 ? recordings[0].publicUrl : pregen?.url;
  const kind: 'native' | 'ai' | null =
    recordings.length > 0 ? 'native' : pregen ? 'ai' : null;

  if (audioUrl && kind) {
    const audio = new Audio(audioUrl);
    audio.playbackRate = options.slow ? 0.75 : 1.0;
    currentAudio = audio;

    audio.onplay = () => options.onStart?.();
    audio.onended = () => {
      currentAudio = null;
      options.onEnd?.();
    };
    audio.onerror = () => {
      currentAudio = null;
      options.onError?.();
    };

    audio.play().catch(() => {
      currentAudio = null;
      options.onError?.();
    });

    return kind;
  }

  if (
    options.allowFallbackTts &&
    options.fallbackText &&
    typeof window !== 'undefined' &&
    'speechSynthesis' in window
  ) {
    const utterance = new SpeechSynthesisUtterance(options.fallbackText);
    utterance.rate = options.slow ? 0.65 : 0.85;
    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();
    window.speechSynthesis.speak(utterance);
    return 'tts';
  }

  return 'none';
}

/**
 * Uploads a native human recording to Supabase Storage (or saves locally in Demo Studio mode).
 * Native recordings automatically override AI clips for that word.
 */
export async function saveNativeRecording(params: {
  wordId: string;
  blob: Blob;
  speakerName: string;
  dialect: string;
  gender: 'male' | 'female' | 'unspecified';
  userId?: string;
}): Promise<{ ok: boolean; mode: 'cloud' | 'local'; recording?: AudioRecording; error?: string }> {
  const { wordId, blob, speakerName, dialect, gender, userId } = params;

  if (supabase && userId) {
    const ext = blob.type.includes('mp4') ? 'm4a' : 'webm';
    const storagePath = `${wordId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: uploadErr } = await supabase.storage
      .from('pronunciations')
      .upload(storagePath, blob, {
        contentType: blob.type || 'audio/webm',
        cacheControl: '31536000',
        upsert: false,
      });

    if (uploadErr) {
      return { ok: false, mode: 'cloud', error: uploadErr.message };
    }

    const { data: pubData } = supabase.storage.from('pronunciations').getPublicUrl(storagePath);

    const { data: inserted, error: dbErr } = await supabase
      .from('audio_recordings')
      .insert({
        word_id: wordId,
        speaker_name: speakerName.trim() || 'Community Speaker',
        dialect,
        gender,
        storage_path: storagePath,
        public_url: pubData.publicUrl,
        status: 'approved',
        recorded_by: userId,
      })
      .select()
      .single();

    if (dbErr) {
      return { ok: false, mode: 'cloud', error: dbErr.message };
    }

    const rec: AudioRecording = {
      id: inserted.id,
      wordId: inserted.word_id,
      speakerName: inserted.speaker_name,
      dialect: inserted.dialect,
      gender: inserted.gender,
      storagePath: inserted.storage_path,
      publicUrl: inserted.public_url,
      status: inserted.status,
      recordedBy: inserted.recorded_by,
      createdAt: inserted.created_at,
    };

    recordingsByWord[wordId] = [rec, ...(recordingsByWord[wordId] || [])];
    notify();
    return { ok: true, mode: 'cloud', recording: rec };
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read audio clip'));
    reader.readAsDataURL(blob);
  });

  const localRec: AudioRecording = {
    id: `local-${Date.now()}`,
    wordId,
    speakerName: speakerName.trim() || 'Local Preview',
    dialect,
    gender,
    storagePath: 'local',
    publicUrl: dataUrl,
    status: 'approved',
    createdAt: new Date().toISOString(),
  };

  saveLocalPreviewRecording(localRec);
  recordingsByWord[wordId] = [localRec, ...(recordingsByWord[wordId] || [])];
  notify();
  return { ok: true, mode: 'local', recording: localRec };
}
