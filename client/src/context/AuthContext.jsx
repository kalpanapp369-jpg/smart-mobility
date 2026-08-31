import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { fetchMe, googleAuthRequest, loginRequest, logoutRequest, registerRequest } from '@/api/auth';
import { setUnauthorizedHandler } from '@/api/client';
import { STORAGE_KEYS } from '@/constants/storage';
import { getErrorMessage } from '@/utils/cn';

export const AuthContext = createContext(null);

function readStoredAuth() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const rawUser = localStorage.getItem(STORAGE_KEYS.USER);
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

function persistAuth(token, user) {
  if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function clearPersistedAuth() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

export function AuthProvider({ children }) {
  const stored = readStoredAuth();
  const [user, setUser] = useState(stored.user);
  const [token, setToken] = useState(stored.token);
  const [initializing, setInitializing] = useState(Boolean(stored.token));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const applySession = useCallback((nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    persistAuth(nextToken, nextUser);
  }, []);

  const clearSession = useCallback(() => {
    setToken(null);
    setUser(null);
    setError(null);
    clearPersistedAuth();
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      if (!window.location.pathname.startsWith('/login')) {
        window.location.assign('/login');
      }
    });

    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      if (!stored.token) {
        setInitializing(false);
        return;
      }

      try {
        const { data } = await fetchMe();
        if (cancelled) return;
        applySession(stored.token, data.data.user);
      } catch {
        if (!cancelled) clearSession();
      } finally {
        if (!cancelled) setInitializing(false);
      }
    }

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [applySession, clearSession, stored.token]);

  const login = useCallback(
    async (credentials) => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await loginRequest(credentials);
        applySession(data.data.token, data.data.user);
        return data.data.user;
      } catch (err) {
        const message = getErrorMessage(err, 'Unable to sign in');
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [applySession]
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await registerRequest(payload);
        applySession(data.data.token, data.data.user);
        return data.data.user;
      } catch (err) {
        const message = getErrorMessage(err, 'Unable to create account');
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [applySession]
  );

  const loginWithGoogle = useCallback(
    async (payload) => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await googleAuthRequest(payload);
        applySession(data.data.token, data.data.user);
        return data.data.user;
      } catch (err) {
        const message = getErrorMessage(err, 'Unable to authenticate with Google');
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [applySession]
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await logoutRequest();
    } catch {
      // Client session is cleared even if the API call fails.
    } finally {
      clearSession();
      setLoading(false);
    }
  }, [clearSession]);

  const updateUser = useCallback((partial) => {
    setUser((current) => {
      if (!current) return current;
      const next = { ...current, ...partial };
      persistAuth(localStorage.getItem(STORAGE_KEYS.TOKEN), next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      initializing,
      loading,
      error,
      login,
      register,
      loginWithGoogle,
      logout,
      updateUser,
    }),
    [user, token, initializing, loading, error, login, register, loginWithGoogle, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
