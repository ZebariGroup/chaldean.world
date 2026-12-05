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
  ageGroup: 'under_30' | '30_49' | '50_69' | '70_plus' | 'unspecified';
  fluency: 'native' | 'fluent' | 'heritage' | 'learner';
  consentGranted: boolean;
}

export interface KioskRecordingRecord {
  id: string;
  deck: 'word' | 'sentence' | 'idiom' | 'story';
  promptId: string;
  packId?: string;
  speakerKey: string;
  speakerName: string;
  dialect: string;
  surethText: string;
  phoneticText?: string;
  englishText?: string;
  addresseeContext?: string;
  speakerNote?: string;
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
  status?: 'pending' | 'verified' | 'flagged';
  upvotes?: number;
  flags?: number;
}

export interface CommunityPreservationStats {
  totalRecordings: number;
  totalVoices: number;
  villagesCount: number;
}

interface StoredQueueItem {
  record: KioskRecordingRecord;
  blob: Blob;
}

const DB_NAME = 'chaldean-kiosk-db';
const DB_VERSION = 2;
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
        age_group: profile.ageGroup || 'unspecified',
        fluency: profile.fluency || 'native',
        consent_granted: profile.consentGranted ?? true,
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
      // offline fallback
    }
  }

  return { promptIds, cloudCount, pendingCount };
}

/**
 * Live Community Preservation Counter (Recordings, Voices, Villages)
 */
export async function fetchCommunityPreservationStats(): Promise<CommunityPreservationStats> {
  if (!supabase) {
    const local = await getAllLocalItems();
    const voices = new Set(local.map((i) => i.record.speakerKey));
    const villages = new Set(local.map((i) => i.record.dialect));
    return {
      totalRecordings: local.length,
      totalVoices: Math.max(1, voices.size),
      villagesCount: Math.max(1, villages.size),
    };
  }

  try {
    const [recsRes, speakersRes] = await Promise.all([
      supabase.from('training_recordings').select('dialect', { count: 'exact' }),
      supabase.from('speaker_profiles').select('dialect', { count: 'exact' }),
    ]);

    const totalRecordings = recsRes.count ?? 0;
    const totalVoices = speakersRes.count ?? (recsRes.data?.length ? 1 : 0);

    const dialectSet = new Set<string>();
    for (const r of recsRes.data || []) if (r.dialect) dialectSet.add(r.dialect);
    for (const s of speakersRes.data || []) if (s.dialect) dialectSet.add(s.dialect);

    return {
      totalRecordings,
      totalVoices,
      villagesCount: Math.max(1, dialectSet.size),
    };
  } catch {
    return { totalRecordings: 0, totalVoices: 0, villagesCount: 0 };
  }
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
      pack_id: record.packId || 'pack-greetings',
      speaker_key: record.speakerKey,
      speaker_name: record.speakerName,
      dialect: record.dialect,
      sureth_text: record.surethText,
      phonetic_text: record.phoneticText || null,
      english_text: record.englishText || null,
      addressee_context: record.addresseeContext || null,
      speaker_note: record.speakerNote || null,
      duration_ms: record.durationMs,
      storage_path: storagePath,
      public_url: pub.publicUrl,
      mime_type: record.mimeType,
      status: 'pending',
    });
    if (dbErr) return { ok: false, error: dbErr.message };
  }

  return { ok: true, publicUrl: pub.publicUrl, storagePath };
}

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
    status: 'pending',
    upvotes: 0,
    flags: 0,
  };

  markPromptRecordedLocally(record.speakerKey, record.promptId);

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
    try {
      await deleteLocalItem(record.id);
    } catch {
      // ignore
    }
    return { synced: true, record: syncedRecord };
  }

  return { synced: false, record, error: uploadRes.error };
}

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

// =============================================================================
// COMMUNITY LISTEN & VERIFY + LIVING DIALECT ATLAS QUERIES
// =============================================================================

export interface CommunityFeedRecording {
  id: string;
  prompt_id: string;
  deck: string;
  speaker_name: string;
  dialect: string;
  english_text: string;
  addressee_context?: string;
  sureth_text?: string;
  public_url: string;
  duration_ms: number;
  upvotes: number;
  flags: number;
  created_at: string;
}

export async function fetchCommunityVerificationFeed(limit = 30): Promise<CommunityFeedRecording[]> {
  if (!supabase) return [];
  try {
    const { data } = await supabase
      .from('training_recordings')
      .select('id, prompt_id, deck, speaker_name, dialect, english_text, addressee_context, sureth_text, public_url, duration_ms, upvotes, flags, created_at')
      .neq('status', 'flagged')
      .order('created_at', { ascending: false })
      .limit(limit);
    return (data as CommunityFeedRecording[]) || [];
  } catch {
    return [];
  }
}

export async function fetchDialectComparisonRecordings(promptId: string): Promise<CommunityFeedRecording[]> {
  if (!supabase) return [];
  try {
    const { data } = await supabase
      .from('training_recordings')
      .select('id, prompt_id, deck, speaker_name, dialect, english_text, addressee_context, sureth_text, public_url, duration_ms, upvotes, flags, created_at')
      .eq('prompt_id', promptId)
      .neq('status', 'flagged')
      .order('upvotes', { ascending: false });
    return (data as CommunityFeedRecording[]) || [];
  } catch {
    return [];
  }
}

export async function voteOnRecording(params: {
  recordingId: string;
  voteType: 'up' | 'flag';
  suggestedSureth?: string;
  reviewerDialect?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Database not connected' };
  try {
    const { error } = await supabase.rpc('vote_on_recording', {
      rec_id: params.recordingId,
      vote_type: params.voteType,
      suggested_text: params.suggestedSureth?.trim() || null,
      rev_dialect: params.reviewerDialect?.trim() || null,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}
