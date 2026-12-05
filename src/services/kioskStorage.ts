import { supabase, isSupabaseConfigured } from './supabase';

export interface SpeakerLocalizationProfile {
  speakerKey: string;
  speakerName: string;
  roleLabel: string;
  dialect: string;
  villageOrigin: string;
  grewUpWhere: string;
  loanwordStyle: 'pure_village' | 'natural_mix' | 'diaspora_mix';
  prefersScript: boolean;
  pronunciationNotes: string;
}

export interface KioskRecordingRecord {
  id: string;
  deck: 'word' | 'sentence' | 'idiom' | 'story';
  promptId: string;
  speakerKey: string;
  speakerName: string;
  dialect: string;
  surethText: string;
  phoneticText?: string;
  englishText?: string;
  speakerNote?: string;
  // Extra metadata for idioms/sayings
  idiomTitle?: string;
  literalEnglish?: string;
  realMeaning?: string;
  whenUsed?: string;
  durationMs: number;
  mimeType: string;
  createdAt: string;
  synced: boolean;
  publicUrl?: string;
  storagePath?: string;
}

interface StoredQueueItem {
  record: KioskRecordingRecord;
  blob: Blob;
}

const DB_NAME = 'chaldean-kiosk-db';
const DB_VERSION = 1;
const STORE_NAME = 'recordings';
const PROFILE_STORAGE_KEY = 'chaldean-kiosk-speaker-profile';
const RECORDED_INDEX_KEY = 'chaldean-kiosk-recorded-index';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'record.id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function putLocalItem(item: StoredQueueItem): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteLocalItem(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllLocalItems(): Promise<StoredQueueItem[]> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result as StoredQueueItem[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export function loadSavedSpeakerProfile(): SpeakerLocalizationProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SpeakerLocalizationProfile) : null;
  } catch {
    return null;
  }
}

export async function saveSpeakerProfile(
  profile: SpeakerLocalizationProfile
): Promise<{ synced: boolean; error?: string }> {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }

  if (!supabase) return { synced: false };

  try {
    const { error } = await supabase.from('speaker_profiles').upsert(
      {
        speaker_key: profile.speakerKey,
        speaker_name: profile.speakerName,
        role_label: profile.roleLabel,
        dialect: profile.dialect,
        village_origin: profile.villageOrigin || null,
        grew_up_where: profile.grewUpWhere || null,
        loanword_style: profile.loanwordStyle,
        prefers_script: profile.prefersScript,
        pronunciation_notes: profile.pronunciationNotes || null,
      },
      { onConflict: 'speaker_key' }
    );
    if (error) return { synced: false, error: error.message };
    return { synced: true };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

function loadLocalRecordedIndex(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(RECORDED_INDEX_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

function markPromptRecordedLocally(speakerKey: string, promptId: string) {
  try {
    const idx = loadLocalRecordedIndex();
    const list = new Set(idx[speakerKey] || []);
    list.add(promptId);
    idx[speakerKey] = Array.from(list);
    localStorage.setItem(RECORDED_INDEX_KEY, JSON.stringify(idx));
  } catch {
    // ignore
  }
}

/**
 * Fetches all prompt IDs already recorded by this speaker (combining Cloud + Local IndexedDB).
 */
export async function fetchRecordedPromptsForSpeaker(speakerKey: string): Promise<{
  promptIds: Set<string>;
  cloudCount: number;
  pendingCount: number;
}> {
  const localIdx = loadLocalRecordedIndex()[speakerKey] || [];
  const promptIds = new Set<string>(localIdx);

  const localItems = await getAllLocalItems();
  let pendingCount = 0;
  for (const item of localItems) {
    if (item.record.speakerKey === speakerKey) {
      promptIds.add(item.record.promptId);
    }
    if (!item.record.synced) pendingCount++;
  }

  let cloudCount = 0;
  if (supabase) {
    try {
      const [recRes, idiomRes] = await Promise.all([
        supabase
          .from('training_recordings')
          .select('prompt_id')
          .eq('speaker_key', speakerKey),
        supabase
          .from('custom_idioms')
          .select('id')
          .eq('speaker_key', speakerKey),
      ]);
      for (const row of recRes.data || []) {
        promptIds.add(row.prompt_id);
        cloudCount++;
      }
      cloudCount += (idiomRes.data || []).length;
    } catch {
      // offline fallback gracefully uses local index
    }
  }

  return { promptIds, cloudCount, pendingCount };
}

async function uploadSingleToCloud(
  record: KioskRecordingRecord,
  blob: Blob
): Promise<{ ok: boolean; publicUrl?: string; storagePath?: string; error?: string }> {
  if (!supabase) return { ok: false, error: 'Cloud storage not configured' };

  const ext = record.mimeType.includes('mp4')
    ? 'm4a'
    : record.mimeType.includes('wav')
      ? 'wav'
      : 'webm';
  const safeSpeaker = record.speakerKey.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'speaker';
  const safePrompt = record.promptId.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'clip';
  const storagePath = `${safeSpeaker}/${record.deck}/${safePrompt}-${Date.now()}.${ext}`;

  const { error: upErr } = await supabase.storage
    .from('training-audio')
    .upload(storagePath, blob, {
      contentType: record.mimeType || 'audio/webm',
      cacheControl: '31536000',
      upsert: false,
    });

  if (upErr) {
    return { ok: false, error: upErr.message };
  }

  const { data: pub } = supabase.storage.from('training-audio').getPublicUrl(storagePath);

  if (record.deck === 'idiom' && record.idiomTitle) {
    const { error: dbErr } = await supabase.from('custom_idioms').insert({
      speaker_key: record.speakerKey,
      speaker_name: record.speakerName,
      dialect: record.dialect,
      title: record.idiomTitle,
      sureth_saying: record.surethText || null,
      literal_english: record.literalEnglish || null,
      real_meaning: record.realMeaning || null,
      when_used: record.whenUsed || null,
      duration_ms: record.durationMs,
      storage_path: storagePath,
      public_url: pub.publicUrl,
      mime_type: record.mimeType,
    });
    if (dbErr) return { ok: false, error: dbErr.message };
  } else {
    const { error: dbErr } = await supabase.from('training_recordings').insert({
      deck: record.deck,
      prompt_id: record.promptId,
      speaker_key: record.speakerKey,
      speaker_name: record.speakerName,
      dialect: record.dialect,
      sureth_text: record.surethText,
      phonetic_text: record.phoneticText || null,
      english_text: record.englishText || null,
      speaker_note: record.speakerNote || null,
      duration_ms: record.durationMs,
      storage_path: storagePath,
      public_url: pub.publicUrl,
      mime_type: record.mimeType,
    });
    if (dbErr) return { ok: false, error: dbErr.message };
  }

  return { ok: true, publicUrl: pub.publicUrl, storagePath };
}

/**
 * Cloud-first save:
 * 1) Persists immediately to IndexedDB so a flaky phone network NEVER loses a take.
 * 2) Uploads directly to Supabase Cloud Storage + Postgres immediately.
 * 3) On successful cloud upload, clears the pending blob from IndexedDB so phone storage stays light!
 */
export async function saveKioskRecording(
  recordInput: Omit<KioskRecordingRecord, 'id' | 'createdAt' | 'synced'>,
  blob: Blob
): Promise<{
  synced: boolean;
  record: KioskRecordingRecord;
  error?: string;
}> {
  const record: KioskRecordingRecord = {
    ...recordInput,
    id: `${recordInput.speakerKey}-${recordInput.promptId}-${Date.now()}`,
    createdAt: new Date().toISOString(),
    synced: false,
  };

  markPromptRecordedLocally(record.speakerKey, record.promptId);

  // Save safely to IndexedDB first as an offline crash-proof buffer
  try {
    await putLocalItem({ record, blob });
  } catch (err) {
    console.warn('IndexedDB buffer skipped:', err);
  }

  if (!isSupabaseConfigured) {
    return { synced: false, record };
  }

  const uploadRes = await uploadSingleToCloud(record, blob);
  if (uploadRes.ok) {
    const syncedRecord: KioskRecordingRecord = {
      ...record,
      synced: true,
      publicUrl: uploadRes.publicUrl,
      storagePath: uploadRes.storagePath,
    };
    // Remove blob from phone IndexedDB once confirmed safely in the cloud
    try {
      await deleteLocalItem(record.id);
    } catch {
      // ignore
    }
    return { synced: true, record: syncedRecord };
  }

  return { synced: false, record, error: uploadRes.error };
}

/**
 * Flushes any offline/pending recordings stored in IndexedDB up to Supabase Cloud.
 */
export async function flushPendingCloudUploads(): Promise<{
  uploaded: number;
  remaining: number;
}> {
  const items = await getAllLocalItems();
  const pending = items.filter((i) => !i.record.synced);
  if (!isSupabaseConfigured || pending.length === 0) {
    return { uploaded: 0, remaining: pending.length };
  }

  let uploaded = 0;
  for (const item of pending) {
    const res = await uploadSingleToCloud(item.record, item.blob);
    if (res.ok) {
      uploaded++;
      await deleteLocalItem(item.record.id);
    }
  }

  return { uploaded, remaining: pending.length - uploaded };
}
