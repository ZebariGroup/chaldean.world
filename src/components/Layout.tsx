import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Search,
  Languages,
  Gamepad2,
  RotateCcw,
  Feather,
  Mic,
  User,
  Sun,
  Moon,
  Flame,
  Star,
  Menu,
  X,
  CloudCheck,
  CloudOff,
  Loader2,
  LogIn,
  Share2,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import SocialShareModal from './SocialShareModal';
import OfflineIndicator from './OfflineIndicator';
import PWAInstallPrompt from './PWAInstallPrompt';
import UpdateNotification from './UpdateNotification';

export default function Layout() {
  const { points, currentStreak, getWordsToReview, syncState } = useProgress();
  const { resolvedTheme, toggleTheme, showScript, toggleScript } = useTheme();
  const { user, profile, openAuthModal } = useAuth();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [dismissedGuestBanner, setDismissedGuestBanner] = useState(() => {
    try {
      return sessionStorage.getItem('chaldean-guest-banner-dismissed') === '1';
    } catch {
      return false;
    }
  });

  const dueCount = getWordsToReview().length;

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navItems = [
    { path: '/learn', label: 'Home', icon: Home },
    { path: '/lessons', label: 'Learn', icon: BookOpen },
    { path: '/dictionary', label: 'Dictionary', icon: Search },
    { path: '/translator', label: 'Translator', icon: Languages },
    { path: '/practice', label: 'Practice', icon: Gamepad2 },
    { path: '/review', label: 'Review', icon: RotateCcw, badge: dueCount },
    { path: '/script', label: 'Script', icon: Feather },
    { path: '/', label: 'Kiosk', icon: Mic },
  ];

  const showGuestSaveBanner = !user && points >= 50 && !dismissedGuestBanner;

  const dismissBanner = () => {
    setDismissedGuestBanner(true);
    try {
      sessionStorage.setItem('chaldean-guest-banner-dismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 transition-colors">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <OfflineIndicator />
      <UpdateNotification />

      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-parchment-200/90 dark:border-lapis-800/90 bg-white/90 dark:bg-lapis-950/90 backdrop-blur-md pt-safe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand */}
          <Link
            to="/learn"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-9 h-9 rounded-xl bg-lapis-600/10 dark:bg-gold-400/10 p-1.5 flex items-center justify-center border border-lapis-200/60 dark:border-gold-400/20 group-hover:scale-105 transition-transform">
              <img
                src="/assyrian-star.svg"
                alt=""
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-lapis-700 dark:text-parchment-50 block">
                Chaldean World
              </span>
              <span className="hidden sm:block text-[11px] font-bold tracking-wide text-gold-700 dark:text-gold-400 uppercase">
                Learn Sureth
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-lapis-600 text-white shadow-sm'
                      : 'text-ink-600 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-lapis-900 hover:text-ink-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 ? (
                    <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold rounded-full bg-flame-500 text-white">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 1-tap East Syriac Script Toggle */}
            <button
              type="button"
              onClick={toggleScript}
              aria-pressed={showScript}
              title={
                showScript
                  ? 'East Syriac script is visible — click to switch to spoken-only view'
                  : 'Show East Syriac (Madnhaya) script alongside spoken Chaldean'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-all ${
                showScript
                  ? 'bg-gold-100 text-gold-700 border-gold-300 dark:bg-gold-500/20 dark:text-gold-300 dark:border-gold-500/40'
                  : 'bg-parchment-100 text-ink-600 border-parchment-200 hover:border-lapis-300 dark:bg-lapis-900 dark:text-parchment-200 dark:border-lapis-800'
              }`}
            >
              <span className="syriac-text text-base leading-none" lang="syr" aria-hidden="true">
                ܣܘܪܝܬ
              </span>
              <span className="hidden xl:inline">{showScript ? 'On' : 'Off'}</span>
            </button>

            {/* Share with Family Button */}
            <button
              type="button"
              onClick={() => setShowShareModal(true)}
              aria-label="Share Chaldean World with family"
              title="Share Chaldean World with family"
              className="p-2 rounded-full text-ink-600 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-lapis-900 transition-colors shrink-0"
            >
              <Share2 className="w-5 h-5 text-lapis-600 dark:text-gold-400" />
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-full text-ink-600 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-lapis-900 transition-colors shrink-0"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-5 h-5 text-gold-400" />
              ) : (
                <Moon className="w-5 h-5 text-lapis-600" />
              )}
            </button>

            {/* Streak & XP Pill */}
            <Link
              to="/account"
              title="View your streak, XP, and progress"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-parchment-100 dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 text-sm font-bold whitespace-nowrap shrink-0 hover:border-gold-400 transition-colors"
            >
              <span className="inline-flex items-center gap-1 text-flame-600 dark:text-flame-400">
                <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {currentStreak}
                  <span className="sr-only"> day streak, </span>
                </span>
              </span>
              <span className="w-px h-3.5 bg-parchment-300 dark:bg-lapis-700" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-gold-700 dark:text-gold-400">
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {points}
                  <span className="sr-only"> XP</span>
                </span>
              </span>
            </Link>

            {/* Account / Sign In Button */}
            {user ? (
              <Link
                to="/account"
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full bg-lapis-50 dark:bg-lapis-900 border border-lapis-200 dark:border-lapis-700 hover:border-lapis-400 whitespace-nowrap shrink-0 transition-colors"
                title={`Signed in as ${profile?.displayName || user.email}`}
              >
                <span className="w-7 h-7 rounded-full bg-lapis-600 text-white text-xs font-bold flex items-center justify-center uppercase">
                  {(profile?.displayName || user.email || 'U')[0]}
                </span>
                <span className="hidden xl:inline text-sm font-semibold max-w-[100px] truncate">
                  {profile?.displayName || 'Account'}
                </span>
                {syncState === 'syncing' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-lapis-500" aria-label="Syncing" />
                ) : syncState === 'synced' ? (
                  <CloudCheck className="w-3.5 h-3.5 text-tigris-600 dark:text-tigris-400" aria-label="Synced" />
                ) : (
                  <CloudOff className="w-3.5 h-3.5 text-ink-500" aria-label="Offline" />
                )}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-lapis-600 hover:bg-lapis-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 shadow-sm transition-all active:scale-95"
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="lg:hidden p-2 rounded-xl text-ink-700 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-lapis-900"
            >
              {drawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Menu */}
        {drawerOpen && (
          <nav
            aria-label="Mobile menu"
            className="lg:hidden border-t border-parchment-200 dark:border-lapis-800 bg-white dark:bg-lapis-950 px-4 py-3 space-y-1 shadow-xl animate-fade-in"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold ${
                    active
                      ? 'bg-lapis-600 text-white'
                      : 'text-ink-700 dark:text-parchment-100 hover:bg-parchment-100 dark:hover:bg-lapis-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-flame-500 text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-parchment-200 dark:border-lapis-800 grid grid-cols-2 gap-2">
              <Link
                to="/studio"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-gold-50 dark:bg-gold-500/15 text-gold-700 dark:text-gold-300 font-semibold text-sm border border-gold-200 dark:border-gold-500/30"
              >
                <Mic className="w-4 h-4" />
                Voice Studio
              </Link>
              <Link
                to="/account"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-parchment-100 dark:bg-lapis-900 text-ink-800 dark:text-parchment-100 font-semibold text-sm border border-parchment-200 dark:border-lapis-800"
              >
                <User className="w-4 h-4" />
                Account &amp; Settings
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Subtle Guest Save Reminder */}
      {showGuestSaveBanner && (
        <div className="bg-lapis-600 text-white px-4 py-2.5 text-sm">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">
              You&apos;ve earned <strong className="text-gold-300">{points} XP</strong> as a guest! Create a free account anytime to back up your streak and sync across devices.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  openAuthModal('Sign in to save your streak, XP, and mastered Sureth words to the cloud.')
                }
                className="px-3.5 py-1.5 rounded-full bg-gold-400 hover:bg-gold-300 text-ink-900 font-bold text-xs transition-colors"
              >
                Save Progress
              </button>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Dismiss save progress reminder"
                className="p-1 rounded-full hover:bg-white/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main
        id="main-content"
        className="flex-1 w-full pb-24 lg:pb-12 focus:outline-none"
        tabIndex={-1}
      >
        <Outlet />
      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block border-t border-parchment-200 dark:border-lapis-800 bg-white/70 dark:bg-lapis-950/80 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-ink-500 dark:text-parchment-300">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-ink-800 dark:text-parchment-100">Chaldean World</strong> · Preserving Sureth for every generation.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/studio" className="hover:text-lapis-600 dark:hover:text-gold-400 font-medium inline-flex items-center gap-1.5">
              <Mic className="w-4 h-4" />
              Voice Studio
            </Link>
            <Link to="/script" className="hover:text-lapis-600 dark:hover:text-gold-400 font-medium">
              Syriac Script
            </Link>
            <Link to="/account" className="hover:text-lapis-600 dark:hover:text-gold-400 font-medium">
              Accessibility &amp; Settings
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-parchment-200 dark:border-lapis-800 bg-white/95 dark:bg-lapis-950/95 backdrop-blur-lg pb-safe"
      >
        <div className="grid grid-cols-5 px-1 py-1.5">
          {[
            { path: '/learn', label: 'Home', icon: Home },
            { path: '/lessons', label: 'Learn', icon: BookOpen },
            { path: '/dictionary', label: 'Words', icon: Search },
            { path: '/', label: 'Record', icon: Mic },
            { path: '/account', label: 'Profile', icon: User, badge: dueCount > 0 ? dueCount : undefined },
          ].map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors ${
                  active
                    ? 'text-lapis-600 dark:text-gold-400 bg-lapis-50 dark:bg-lapis-900'
                    : 'text-ink-500 dark:text-parchment-300'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold">{item.label}</span>
                {item.badge ? (
                  <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-flame-500" aria-hidden="true" />
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>

      <AuthModal />
      <SocialShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title="Share Chaldean World"
      />
      <PWAInstallPrompt />
    </div>
  );
}
