import * as SecureStore from 'expo-secure-store';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { ApiError, CloudflareClient, createClient } from '../api/cloudflare';

const TOKEN_KEY = 'cf_api_token';
const KIND_KEY = 'cf_token_kind';

/**
 * Cloudflare tokens come in two flavours that matter here:
 * - 'user' tokens can read GET /user.
 * - 'account' (account-owned) tokens get a 403 (code 9109) on /user and
 *   /user/tokens; they work through /accounts instead. The app branches on
 *   this so sign-in never depends on /user succeeding.
 */
export type TokenKind = 'user' | 'account';

interface AuthContextValue {
  /** The stored API token, or null when signed out. */
  token: string | null;
  /** Whether the token is user-owned or account-owned (see TokenKind). */
  tokenKind: TokenKind;
  /** Ready-to-use API client for the current token, or null when signed out. */
  client: CloudflareClient | null;
  /** True while the stored token is being restored on launch. */
  loading: boolean;
  /** Verify a candidate token against the API, then persist it on-device. */
  signIn: (candidate: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  token: null,
  tokenKind: 'user',
  client: null,
  loading: true,
  signIn: async () => undefined,
  signOut: async () => undefined,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [tokenKind, setTokenKind] = useState<TokenKind>('user');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [stored, kind] = await Promise.all([
          SecureStore.getItemAsync(TOKEN_KEY),
          SecureStore.getItemAsync(KIND_KEY),
        ]);
        if (!cancelled) {
          setToken(stored);
          setTokenKind(kind === 'account' ? 'account' : 'user');
        }
      } catch {
        if (!cancelled) setToken(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (candidate: string) => {
    const trimmed = candidate.trim();
    if (!trimmed) {
      throw new ApiError('Paste an API token to continue.');
    }
    const probe = createClient(trimmed);
    const result = await probe.verifyToken();
    if (result.status && result.status !== 'active') {
      throw new ApiError(`That token is ${result.status}, not active.`);
    }
    // Branch on token flavour: user tokens answer GET /user; account-owned
    // tokens 403 there (code 9109) and must be detected via /accounts.
    let kind: TokenKind = 'account';
    try {
      await probe.getUser();
      kind = 'user';
    } catch {
      try {
        await probe.listAccounts();
        kind = 'account';
      } catch {
        // Token verified active but neither probe answered (for example a
        // zone-scoped token). Keep the account branch; every screen reports
        // its own honest errors for anything the token cannot reach.
        kind = 'account';
      }
    }
    await SecureStore.setItemAsync(TOKEN_KEY, trimmed);
    await SecureStore.setItemAsync(KIND_KEY, kind);
    setTokenKind(kind);
    setToken(trimmed);
  }, []);

  const signOut = useCallback(async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(KIND_KEY);
    setToken(null);
    setTokenKind('user');
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      tokenKind,
      client: token ? createClient(token) : null,
      loading,
      signIn,
      signOut,
    }),
    [token, tokenKind, loading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
