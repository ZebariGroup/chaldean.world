import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { DisplayPreferences, TextScale, ThemeMode } from '../types';

const STORAGE_KEY = 'chaldean-v2-display';

const defaultDisplay: DisplayPreferences = {
  theme: 'system',
  textScale: 'normal',
  showScript: false, // Spoken-first default; toggleable anywhere in 1 tap
  audioEnabled: true,
  fallbackTts: false, // Keep off by default so we never confuse learners with Arabic TTS
};

interface ThemeContextType extends DisplayPreferences {
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setTextScale: (scale: TextScale) => void;
  toggleScript: () => void;
  setShowScript: (show: boolean) => void;
  setAudioEnabled: (enabled: boolean) => void;
  setFallbackTts: (enabled: boolean) => void;
  hydrateDisplay: (partial: Partial<DisplayPreferences>) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [display, setDisplay] = useState<DisplayPreferences>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultDisplay, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultDisplay;
  });

  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(getSystemTheme);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    display.theme === 'system' ? systemTheme : display.theme;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.setAttribute('data-text-scale', display.textScale);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(display));
    } catch {
      // ignore quota errors
    }
  }, [display, resolvedTheme]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setDisplay((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setDisplay((prev) => {
      const active = prev.theme === 'system' ? getSystemTheme() : prev.theme;
      return { ...prev, theme: active === 'dark' ? 'light' : 'dark' };
    });
  }, []);

  const setTextScale = useCallback((textScale: TextScale) => {
    setDisplay((prev) => ({ ...prev, textScale }));
  }, []);

  const toggleScript = useCallback(() => {
    setDisplay((prev) => ({ ...prev, showScript: !prev.showScript }));
  }, []);

  const setShowScript = useCallback((showScript: boolean) => {
    setDisplay((prev) => ({ ...prev, showScript }));
  }, []);

  const setAudioEnabled = useCallback((audioEnabled: boolean) => {
    setDisplay((prev) => ({ ...prev, audioEnabled }));
  }, []);

  const setFallbackTts = useCallback((fallbackTts: boolean) => {
    setDisplay((prev) => ({ ...prev, fallbackTts }));
  }, []);

  const hydrateDisplay = useCallback((partial: Partial<DisplayPreferences>) => {
    setDisplay((prev) => ({
      ...prev,
      ...(partial.theme ? { theme: partial.theme } : {}),
      ...(partial.textScale ? { textScale: partial.textScale } : {}),
      ...(typeof partial.showScript === 'boolean' ? { showScript: partial.showScript } : {}),
      ...(typeof partial.audioEnabled === 'boolean' ? { audioEnabled: partial.audioEnabled } : {}),
      ...(typeof partial.fallbackTts === 'boolean' ? { fallbackTts: partial.fallbackTts } : {}),
    }));
  }, []);

  const value = useMemo(
    () => ({
      ...display,
      resolvedTheme,
      setTheme,
      toggleTheme,
      setTextScale,
      toggleScript,
      setShowScript,
      setAudioEnabled,
      setFallbackTts,
      hydrateDisplay,
    }),
    [
      display,
      resolvedTheme,
      setTheme,
      toggleTheme,
      setTextScale,
      toggleScript,
      setShowScript,
      setAudioEnabled,
      setFallbackTts,
      hydrateDisplay,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
