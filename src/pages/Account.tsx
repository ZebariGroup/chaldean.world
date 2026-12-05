import { useState, useMemo } from 'react';
import {
  User,
  Cloud,
  CloudCheck,
  CloudOff,
  Loader2,
  LogOut,
  LogIn,
  Sun,
  Moon,
  Monitor,
  Type,
  Volume2,
  Bell,
  Download,
  Upload,
  Copy,
  CheckCircle2,
  Trash2,
  Flame,
  Star,
  BookOpen,
  Award,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useProgress } from '../context/ProgressContext';
import { requestNotificationPermission } from '../utils/notifications';
import type { TextScale, ThemeMode } from '../types';

export default function Account() {
  const { user, profile, openAuthModal, signOut, updateDisplayName, isConfigured } = useAuth();
  const {
    theme,
    setTheme,
    textScale,
    setTextScale,
    showScript,
    setShowScript,
    audioEnabled,
    setAudioEnabled,
    fallbackTts,
    setFallbackTts,
  } = useTheme();
  const {
    points,
    level,
    currentStreak,
    longestStreak,
    wordsLearned,
    completedLessons,
    totalStudyTime,
    badges,
    activityLog,
    preferences,
    updatePreferences,
    exportProgress,
    importProgress,
    resetProgress,
    syncState,
    lastSyncedAt,
    triggerCloudSync,
  } = useProgress();

  const [editingName, setEditingName] = useState(profile?.displayName || '');
  const [nameFeedback, setNameFeedback] = useState<string | null>(null);
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Build 7-day learning activity heatmap
  const last7Days = useMemo(() => {
    const days: Array<{ iso: string; label: string; xp: number }> = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      days.push({ iso, label, xp: activityLog[iso]?.xp || 0 });
    }
    return days;
  }, [activityLog]);

  const maxDayXp = Math.max(50, ...last7Days.map((d) => d.xp));

  const handleSaveName = async () => {
    const res = await updateDisplayName(editingName);
    setNameFeedback(res.error || res.message || null);
    window.setTimeout(() => setNameFeedback(null), 3000);
  };

  const handleCopyBackup = () => {
    navigator.clipboard.writeText(exportProgress());
    setCopiedBackup(true);
    window.setTimeout(() => setCopiedBackup(false), 2500);
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chaldean-world-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportText = () => {
    if (!importText.trim()) return;
    const res = importProgress(importText);
    if (res.ok) {
      setImportText('');
      setImportFeedback('Progress restored successfully!');
    } else {
      setImportFeedback(res.error || 'Could not import backup.');
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const res = importProgress(String(ev.target?.result || ''));
      setImportFeedback(res.ok ? 'Backup file restored!' : res.error || 'Invalid file.');
    };
    reader.readAsText(file);
  };

  const earnedBadgesCount = badges.filter((b) => b.earnedAt).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Account, Progress &amp; Accessibility
        </h1>
        <p className="text-ink-500 dark:text-parchment-300 mt-1">
          Manage cloud sync, personalize text size &amp; theme, and track your Sureth milestones.
        </p>
      </div>

      {/* Account & Cloud Sync Card */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card">
        {user ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-lapis-600 text-white font-display text-2xl font-bold flex items-center justify-center uppercase">
                  {(profile?.displayName || user.email || 'U')[0]}
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold">
                    {profile?.displayName || 'Chaldean Learner'}
                  </h2>
                  <p className="text-sm text-ink-500 dark:text-parchment-300">{user.email}</p>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold">
                    {syncState === 'syncing' ? (
                      <span className="text-lapis-600 dark:text-lapis-300 inline-flex items-center gap-1">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Syncing to cloud...
                      </span>
                    ) : syncState === 'synced' ? (
                      <span className="text-tigris-700 dark:text-tigris-400 inline-flex items-center gap-1">
                        <CloudCheck className="w-3.5 h-3.5" /> Synced across devices
                        {lastSyncedAt ? ` · ${new Date(lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}
                      </span>
                    ) : (
                      <span className="text-ink-500 inline-flex items-center gap-1">
                        <CloudOff className="w-3.5 h-3.5" /> Local cache (syncs when online)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={triggerCloudSync}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-parchment-300 dark:border-lapis-700 text-xs font-bold hover:border-lapis-400"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Sync Now
                </button>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-parchment-100 dark:bg-lapis-800 hover:bg-red-50 hover:text-red-600 text-xs font-bold transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-parchment-200 dark:border-lapis-800 flex flex-wrap items-end gap-3">
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="profile-display-name" className="block text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-1">
                  Display Name
                </label>
                <input
                  id="profile-display-name"
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  placeholder={profile?.displayName || 'Your name'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                />
              </div>
              <button
                type="button"
                onClick={handleSaveName}
                className="px-4 py-2.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-sm"
              >
                Save Name
              </button>
              {nameFeedback && (
                <p className="text-xs font-semibold text-tigris-700 dark:text-tigris-400">
                  {nameFeedback}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-lapis-50 dark:bg-lapis-800 text-lapis-600 dark:text-gold-400 flex items-center justify-center shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <span>Learning as a Guest</span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
                    Local Device
                  </span>
                </h2>
                <p className="text-sm text-ink-500 dark:text-parchment-300 mt-1 max-w-xl">
                  {isConfigured
                    ? 'Sign in free with Google, Email, or a 1-click Magic Link to back up your streak, XP, favorites, and review cards across all your devices.'
                    : 'Your progress is saved safely on this device. Connect Hosted Supabase (see SUPABASE_SETUP.md) whenever you are ready to enable cloud accounts.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openAuthModal()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-sm shadow-md shrink-0"
            >
              {isConfigured ? <LogIn className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
              <span>{isConfigured ? 'Sign In / Create Account' : 'Cloud Setup Info'}</span>
            </button>
          </div>
        )}
      </section>

      {/* Stats + 7-Day Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Level', value: level, sub: `${points} XP`, icon: Star, tone: 'text-gold-600 dark:text-gold-400' },
            { label: 'Streak', value: `${currentStreak}d`, sub: `Best: ${longestStreak}d`, icon: Flame, tone: 'text-flame-600 dark:text-flame-400' },
            { label: 'Words', value: wordsLearned.length, sub: `${completedLessons.length} lessons`, icon: BookOpen, tone: 'text-lapis-600 dark:text-lapis-300' },
            { label: 'Badges', value: `${earnedBadgesCount}/${badges.length}`, sub: `${totalStudyTime} min`, icon: Award, tone: 'text-tigris-600 dark:text-tigris-400' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-4 shadow-card"
              >
                <Icon className={`w-5 h-5 mb-2 ${stat.tone}`} />
                <p className={`text-2xl font-extrabold ${stat.tone}`}>{stat.value}</p>
                <p className="text-xs font-bold text-ink-700 dark:text-parchment-200 mt-0.5">
                  {stat.label}
                </p>
                <p className="text-[11px] text-ink-500 dark:text-parchment-300">{stat.sub}</p>
              </div>
            );
          })}
        </div>

        {/* 7-Day XP Activity Chart */}
        <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-sm uppercase tracking-wider text-ink-500 dark:text-parchment-300">
              Last 7 Days Activity
            </h2>
            <span className="text-xs font-bold text-lapis-600 dark:text-gold-400">
              {last7Days.reduce((acc, d) => acc + d.xp, 0)} XP
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
            {last7Days.map((day) => {
              const heightPct = day.xp > 0 ? Math.max(18, Math.round((day.xp / maxDayXp) * 100)) : 8;
              return (
                <div key={day.iso} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    title={`${day.label}: ${day.xp} XP`}
                    className={`w-full rounded-t-lg transition-all ${
                      day.xp > 0
                        ? 'bg-gradient-to-t from-lapis-600 to-lapis-400 dark:from-gold-500 dark:to-gold-300'
                        : 'bg-parchment-200 dark:bg-lapis-800'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[11px] font-semibold text-ink-500 dark:text-parchment-300">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Accessibility & Display Preferences */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold">Accessibility &amp; Learning Display</h2>
          <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5">
            Tailor Chaldean World for comfortable reading across all ages and devices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Theme */}
          <div className="space-y-2">
            <label className="text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4 text-gold-600 dark:text-gold-400" />
              Color Theme
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'system', label: 'Auto', icon: Monitor },
                  { id: 'light', label: 'Light', icon: Sun },
                  { id: 'dark', label: 'Dark', icon: Moon },
                ] as Array<{ id: ThemeMode; label: string; icon: typeof Sun }>
              ).map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={theme === opt.id}
                    onClick={() => setTheme(opt.id)}
                    className={`py-3 px-3 rounded-xl border-2 text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                      theme === opt.id
                        ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-white'
                        : 'border-parchment-200 dark:border-lapis-800 text-ink-600 dark:text-parchment-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Scaling */}
          <div className="space-y-2">
            <label className="text-sm font-bold flex items-center gap-2">
              <Type className="w-4 h-4 text-lapis-600 dark:text-gold-400" />
              Text Size (Elder-Friendly Scaling)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'normal', label: 'Standard' },
                  { id: 'large', label: 'Large' },
                  { id: 'xl', label: 'Extra Large' },
                ] as Array<{ id: TextScale; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={textScale === opt.id}
                  onClick={() => setTextScale(opt.id)}
                  className={`py-3 px-3 rounded-xl border-2 text-sm font-bold transition-all ${
                    textScale === opt.id
                      ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-white'
                      : 'border-parchment-200 dark:border-lapis-800 text-ink-600 dark:text-parchment-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Daily Goal */}
          <div className="space-y-2">
            <label htmlFor="daily-goal-select" className="text-sm font-bold block">
              Daily Lesson Goal
            </label>
            <select
              id="daily-goal-select"
              value={preferences.dailyGoal}
              onChange={(e) => updatePreferences({ dailyGoal: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-semibold outline-none focus:border-lapis-500"
            >
              <option value={1}>1 lesson / day (Casual · 3 min)</option>
              <option value={3}>3 lessons / day (Steady · 10 min)</option>
              <option value={5}>5 lessons / day (Dedicated · 15 min)</option>
              <option value={10}>10 lessons / day (Immersion)</option>
            </select>
          </div>

          {/* Dialect Focus */}
          <div className="space-y-2">
            <label htmlFor="dialect-pref-select" className="text-sm font-bold block">
              Preferred Dialect Tag
            </label>
            <select
              id="dialect-pref-select"
              value={preferences.dialectPref}
              onChange={(e) => updatePreferences({ dialectPref: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-semibold outline-none focus:border-lapis-500"
            >
              <option value="General">Everyday Chaldean (Nineveh Plains / General)</option>
              <option value="Tel Keppe">Tel Keppe</option>
              <option value="Alqosh">Alqosh</option>
              <option value="Baghdad">Baghdad Chaldean</option>
              <option value="Zakho">Zakho</option>
            </select>
          </div>
        </div>

        {/* Toggle Rows */}
        <div className="pt-4 border-t border-parchment-200 dark:border-lapis-800 space-y-4">
          {[
            {
              title: 'Show East Syriac Script (ܣܘܪܝܬ) alongside spoken words',
              desc: 'Keep off for a spoken-first phonetic experience, or turn on anytime to read Madnhaya script.',
              checked: showScript,
              onToggle: () => setShowScript(!showScript),
            },
            {
              title: 'Pronunciation Audio',
              desc: 'Play authentic native-speaker recordings whenever available across lessons and dictionary.',
              checked: audioEnabled,
              onToggle: () => setAudioEnabled(!audioEnabled),
              icon: Volume2,
            },
            {
              title: 'Experimental Browser Speech Fallback',
              desc: 'Off by default so unrecorded words show clean syllable guides instead of synthetic browser voices.',
              checked: fallbackTts,
              onToggle: () => setFallbackTts(!fallbackTts),
            },
            {
              title: 'Daily Practice Reminders',
              desc: 'Gentle browser notification to protect your learning streak.',
              checked: preferences.notificationsEnabled,
              icon: Bell,
              onToggle: async () => {
                if (!preferences.notificationsEnabled) {
                  const ok = await requestNotificationPermission();
                  if (ok) updatePreferences({ notificationsEnabled: true });
                } else {
                  updatePreferences({ notificationsEnabled: false });
                }
              },
            },
          ].map((row) => (
            <div key={row.title} className="flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-sm text-ink-900 dark:text-white">{row.title}</p>
                <p className="text-xs text-ink-500 dark:text-parchment-300 mt-0.5">{row.desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={row.checked}
                aria-label={row.title}
                onClick={row.onToggle}
                className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                  row.checked ? 'bg-lapis-600 dark:bg-gold-500' : 'bg-parchment-300 dark:bg-lapis-700'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow transform transition-transform ${
                    row.checked ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Achievements</h2>
          <span className="text-sm font-bold text-gold-600 dark:text-gold-400">
            {earnedBadgesCount} / {badges.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border-2 p-4 transition-all ${
                badge.earnedAt
                  ? 'border-gold-300 dark:border-gold-500/40 bg-gold-50/60 dark:bg-gold-500/10'
                  : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50/40 dark:bg-lapis-950/40 opacity-55'
              }`}
            >
              <div className="text-2xl mb-2">{badge.earnedAt ? badge.icon : '🔒'}</div>
              <p className="font-bold text-sm">{badge.name}</p>
              <p className="text-xs text-ink-500 dark:text-parchment-300 mt-0.5">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Data Portability & Backup */}
      <section className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 shadow-card space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold">Data &amp; Backups</h2>
          <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5">
            Export or restore your progress anytime (supports both v1 and v2 backup files).
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopyBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-sm"
          >
            {copiedBackup ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedBackup ? 'Copied JSON!' : 'Copy Backup'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-tigris-600 hover:bg-tigris-700 text-white font-bold text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download File</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-parchment-100 dark:bg-lapis-800 hover:bg-parchment-200 font-bold text-sm cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Restore from File</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Or paste exported backup JSON here..."
            aria-label="Paste progress backup JSON"
            className="flex-1 px-4 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImportText}
            className="px-4 py-2.5 rounded-xl bg-lapis-600 hover:bg-lapis-700 disabled:opacity-45 text-white font-bold text-sm"
          >
            Restore Text
          </button>
        </div>

        {importFeedback && (
          <p className="text-sm font-semibold text-lapis-700 dark:text-gold-300">{importFeedback}</p>
        )}

        <div className="pt-4 border-t border-parchment-200 dark:border-lapis-800">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 dark:text-red-400 hover:underline"
            >
              <Trash2 className="w-4 h-4" /> Reset Local Progress
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800">
              <p className="text-sm font-semibold text-red-700 dark:text-red-200 flex-1">
                Are you sure? This resets local streaks, XP, and lesson checkmarks.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Yes, Reset Everything
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl bg-white dark:bg-lapis-900 text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
