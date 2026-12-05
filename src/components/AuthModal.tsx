import { useState, useEffect, type FormEvent } from 'react';
import { X, Mail, Sparkles, Lock, User, CheckCircle2, AlertCircle, Cloud } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type AuthTab = 'signin' | 'signup' | 'magic';

export default function AuthModal() {
  const {
    authModalOpen,
    authModalReason,
    closeAuthModal,
    isConfigured,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signInWithMagicLink,
  } = useAuth();

  const [tab, setTab] = useState<AuthTab>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!authModalOpen) {
      setError(null);
      setMessage(null);
      setBusy(false);
    }
  }, [authModalOpen]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  const handleGoogle = async () => {
    setError(null);
    setMessage(null);
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.error) setError(res.error);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setBusy(true);

    let res: { error?: string; message?: string } = {};
    if (tab === 'signin') {
      res = await signInWithEmail(email, password);
    } else if (tab === 'signup') {
      res = await signUpWithEmail(email, password, displayName);
    } else {
      res = await signInWithMagicLink(email);
    }

    setBusy(false);
    if (res.error) setError(res.error);
    if (res.message) setMessage(res.message);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/65 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-lapis-700 via-lapis-600 to-lapis-800 text-white p-6 heritage-pattern">
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in dialog"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 p-2 flex items-center justify-center">
              <img src="/assyrian-star.svg" alt="" className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 id="auth-modal-title" className="font-display text-2xl font-bold leading-tight">
                Save Your Progress
              </h2>
              <p className="text-lapis-100 text-sm">Free account · Sync across all devices</p>
            </div>
          </div>

          <p className="text-sm text-lapis-100/95 leading-relaxed">
            {authModalReason ||
              'Keep your streaks, XP, favorites, and spaced repetition reviews backed up safely. Any guest progress on this device merges automatically.'}
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {!isConfigured ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-gold-300 dark:border-gold-600/40 bg-gold-50 dark:bg-gold-500/10 p-4 text-sm text-ink-800 dark:text-parchment-100">
                <div className="flex items-start gap-3">
                  <Cloud className="w-5 h-5 text-gold-600 dark:text-gold-400 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-bold">Running in Local Guest Mode</p>
                    <p className="text-ink-600 dark:text-parchment-200 leading-relaxed">
                      Everything you learn is saved right here on your device. To turn on live Google, Email &amp; Magic-Link sign-in, connect your free Hosted Supabase keys in{' '}
                      <code className="px-1.5 py-0.5 rounded bg-parchment-200 dark:bg-lapis-800 text-xs font-mono">
                        .env.local
                      </code>{' '}
                      (see <code className="text-xs font-mono">SUPABASE_SETUP.md</code>).
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAuthModal}
                className="w-full py-3.5 px-5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold transition-colors"
              >
                Continue Learning as Guest
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Google OAuth */}
              <button
                type="button"
                disabled={busy}
                onClick={handleGoogle}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl border-2 border-parchment-200 dark:border-lapis-700 bg-white dark:bg-lapis-950 hover:bg-parchment-50 dark:hover:bg-lapis-800 text-ink-900 dark:text-white font-semibold transition-all disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center">
                <div className="flex-grow border-t border-parchment-200 dark:border-lapis-800" />
                <span className="px-3 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  or with email
                </span>
                <div className="flex-grow border-t border-parchment-200 dark:border-lapis-800" />
              </div>

              {/* Mode Tabs */}
              <div
                className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-parchment-100 dark:bg-lapis-950"
                role="tablist"
              >
                {[
                  { id: 'signin' as const, label: 'Sign In' },
                  { id: 'signup' as const, label: 'Create' },
                  { id: 'magic' as const, label: 'Email Link' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => {
                      setTab(t.id);
                      setError(null);
                      setMessage(null);
                    }}
                    className={`py-2 px-2 rounded-lg text-sm font-semibold transition-all ${
                      tab === t.id
                        ? 'bg-white dark:bg-lapis-800 text-lapis-700 dark:text-white shadow-sm'
                        : 'text-ink-600 dark:text-parchment-300 hover:text-ink-900 dark:hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {message && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-tigris-50 dark:bg-tigris-600/20 border border-tigris-500/40 text-tigris-700 dark:text-tigris-100 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {tab === 'signup' && (
                  <div>
                    <label htmlFor="auth-name" className="block text-sm font-semibold mb-1.5">
                      First Name (or Nickname)
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="auth-name"
                        type="text"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="e.g., Maryam or Yousif"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-ink-900 dark:text-white focus:border-lapis-500 outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-sm font-semibold mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-ink-900 dark:text-white focus:border-lapis-500 outline-none"
                    />
                  </div>
                </div>

                {tab !== 'magic' && (
                  <div>
                    <label htmlFor="auth-password" className="block text-sm font-semibold mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="auth-password"
                        type="password"
                        required
                        minLength={6}
                        autoComplete={tab === 'signup' ? 'new-password' : 'current-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-ink-900 dark:text-white focus:border-lapis-500 outline-none"
                      />
                    </div>
                  </div>
                )}

                {tab === 'magic' && (
                  <p className="text-xs text-ink-500 dark:text-parchment-300 leading-relaxed">
                    No password needed—we&apos;ll email you a single-click sign-in link. Great for phones and tablets!
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-3.5 px-5 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold shadow-md transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {tab === 'magic' && <Sparkles className="w-4 h-4" />}
                  <span>
                    {busy
                      ? 'Please wait...'
                      : tab === 'signin'
                        ? 'Sign In & Sync'
                        : tab === 'signup'
                          ? 'Create Free Account'
                          : 'Send 1-Click Sign-In Link'}
                  </span>
                </button>
              </form>

              <button
                type="button"
                onClick={closeAuthModal}
                className="w-full text-center text-sm font-medium text-ink-500 dark:text-parchment-300 hover:text-ink-900 dark:hover:text-white py-1"
              >
                Maybe later — keep learning as a guest
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
