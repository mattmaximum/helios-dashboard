import { useState, useEffect, ReactNode } from 'react';
import { TimeContext } from './timeContext';
import type { TimeMode } from './timeContext';

const NOW_TICK_MS = 60_000;

export function TimeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<TimeMode>(() => {
    try { return (localStorage.getItem('helios-time-mode') as TimeMode) ?? 'local'; }
    catch { return 'local'; }
  });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), NOW_TICK_MS);
    return () => clearInterval(id);
  }, []);

  const toggle = () => {
    const next: TimeMode = mode === 'local' ? 'utc' : 'local';
    setMode(next);
    try { localStorage.setItem('helios-time-mode', next); } catch { /* localStorage unavailable */ }
  };

  const tz = mode === 'utc' ? 'UTC' : undefined;
  const suffix = mode === 'utc' ? ' UTC' : '';

  const fmt = (iso: string, opts?: Intl.DateTimeFormatOptions) =>
    new Date(iso).toLocaleString(undefined, { timeZone: tz, ...opts });

  const fmtMs = (ms: number, opts?: Intl.DateTimeFormatOptions) =>
    new Date(ms).toLocaleString(undefined, { timeZone: tz, ...opts });

  return (
    <TimeContext.Provider value={{ mode, toggle, fmt, fmtMs, suffix, now }}>
      {children}
    </TimeContext.Provider>
  );
}
