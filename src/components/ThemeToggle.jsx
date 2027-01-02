import { useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemDark() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getEffectiveScheme(stored) {
  if (stored === 'light' || stored === 'dark') return stored;
  return getSystemDark() ? 'dark' : 'light';
}

function applyMetaScheme(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored === 'light' || stored === 'dark' ? stored : 'light dark';
  }
}

/**
 * Two-state color-scheme toggle following modern-web-guidance:
 * toggles between opposite rendered theme and system default.
 */
export default function ThemeToggle() {
  const [storedScheme, setStoredScheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [systemDark, setSystemDark] = useState(getSystemDark);

  useEffect(() => {
    applyMetaScheme(storedScheme);
  }, [storedScheme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e) => setSystemDark(e.matches);
    const onStorageChange = (e) => {
      if (e.key === STORAGE_KEY) {
        setStoredScheme(e.newValue);
      }
    };
    mq.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorageChange);
    return () => {
      mq.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorageChange);
    };
  }, []);

  const currentRendered =
    storedScheme === 'light' || storedScheme === 'dark'
      ? storedScheme
      : systemDark
        ? 'dark'
        : 'light';

  const handleToggle = () => {
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const systemRendered = systemDark ? 'dark' : 'light';
    if (target === systemRendered) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors if blocked
      }
      setStoredScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors if blocked
      }
      setStoredScheme(target);
    }
  };

  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={handleToggle}
      aria-label={
        currentRendered === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      title={
        currentRendered === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
    >
      <span aria-hidden="true">{currentRendered === 'dark' ? '☀️' : '🌙'}</span>
      <span>{currentRendered === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
