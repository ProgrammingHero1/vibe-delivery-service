import React, { useEffect, useState } from 'react';

const KEY = 'vibe-theme';
const LIGHT = 'vibe';
const DARK = 'vibe_dark';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(KEY) || LIGHT;
    } catch {
      return LIGHT;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch {}
  }, [theme]);

  function toggle() {
    setTheme((t) => (t === LIGHT ? DARK : LIGHT));
  }

  return (
    <button aria-label="Toggle theme" onClick={toggle} className="btn btn-ghost">
      {theme === DARK ? '☀️' : '🌙'}
    </button>
  );
}
