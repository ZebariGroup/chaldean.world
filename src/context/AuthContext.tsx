import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import type { UserProfile } from '../types';

interface AuthResult {
  error?: string;
  message?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  isLoading: boolean;
  isConfigured: boolean;
  authModalOpen: boolean;
  authModalReason: string | null;
  openAuthModal: (reason?: string) => void;
  closeAuthModal: () => void;
  setProfileState: (profile: UserProfile | null) => void;
  signInWithGoogle: () => Promise<AuthResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthResult>;
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<AuthResult>;
  signInWithMagicLink: (email: string) => Promise<AuthResult>;
  updateDisplayName: (displayName: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        const u = data.session.user;
        setProfile((prev) =>
          prev && prev.id === u.id
            ? prev
            : {
                id: u.id,
                email: u.email,
                displayName:
                  u.user_metadata?.full_name ||
                  u.user_metadata?.name ||
                  u.email?.split('@')[0] ||
                  'Learner',
                avatarUrl: u.user_metadata?.avatar_url || null,
                role: 'learner',
              }
        );
      }
      setIsLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (!nextSession?.user) {
        setProfile(null);
      } else {
        const u = nextSession.user;
        setProfile((prev) =>
          prev && prev.id === u.id
            ? prev
            : {
                id: u.id,
                email: u.email,
                displayName:
                  u.user_metadata?.full_name ||
                  u.user_metadata?.name ||
                  u.email?.split('@')[0] ||
                  'Learner',
                avatarUrl: u.user_metadata?.avatar_url || null,
                role: 'learner',
              }
        );
        setAuthModalOpen(false);
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const openAuthModal = useCallback((reason?: string) => {
    setAuthModalReason(reason || null);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setAuthModalReason(null);
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<AuthResult> => {
    if (!supabase) return { error: 'Cloud accounts are not configured yet.' };
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    if (error) return { error: error.message };
    return {};
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      if (!supabase) return { error: 'Cloud accounts are not configured yet.' };
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      return {};
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string): Promise<AuthResult> => {
      if (!supabase) return { error: 'Cloud accounts are not configured yet.' };
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: displayName.trim() || email.split('@')[0] },
        },
      });
      if (error) return { error: error.message };
      if (!data.session) {
        return {
          message: 'Check your email inbox to confirm your account—your guest progress will sync as soon as you sign in!',
        };
      }
      return {};
    },
    []
  );

  const signInWithMagicLink = useCallback(async (email: string): Promise<AuthResult> => {
    if (!supabase) return { error: 'Cloud accounts are not configured yet.' };
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    });
    if (error) return { error: error.message };
    return {
      message: `We sent a 1-click sign-in link to ${email}. Open it on this device to sync your learning!`,
    };
  }, []);

  const updateDisplayName = useCallback(
    async (displayName: string): Promise<AuthResult> => {
      const cleaned = displayName.trim();
      if (!cleaned) return { error: 'Please enter a display name.' };
      if (!supabase || !user) return { error: 'Sign in first to update your profile.' };

      const { error } = await supabase
        .from('profiles')
        .update({ display_name: cleaned })
        .eq('id', user.id);

      if (error) return { error: error.message };
      setProfile((prev) => (prev ? { ...prev, displayName: cleaned } : prev));
      return { message: 'Profile updated!' };
    },
    [user]
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      session,
      profile,
      isLoading,
      isConfigured: isSupabaseConfigured,
      authModalOpen,
      authModalReason,
      openAuthModal,
      closeAuthModal,
      setProfileState: setProfile,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signInWithMagicLink,
      updateDisplayName,
      signOut,
    }),
    [
      user,
      session,
      profile,
      isLoading,
      authModalOpen,
      authModalReason,
      openAuthModal,
      closeAuthModal,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signInWithMagicLink,
      updateDisplayName,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
