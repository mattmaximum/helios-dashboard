import { createContext } from 'react';

export type TimeMode = 'local' | 'utc';

export interface TimeContextValue {
  mode: TimeMode;
  toggle: () => void;
  /** Format an ISO string with optional Intl options, respecting current mode */
  fmt: (iso: string, opts?: Intl.DateTimeFormatOptions) => string;
  /** Format a millisecond timestamp, respecting current mode */
  fmtMs: (ms: number, opts?: Intl.DateTimeFormatOptions) => string;
  /** " UTC" when in UTC mode, "" in local mode — append to formatted strings */
  suffix: string;
  /** Current time in ms, refreshed periodically — use instead of Date.now() during render */
  now: number;
}

export const TimeContext = createContext<TimeContextValue>({
  mode: 'local',
  toggle: () => {},
  fmt: (iso, opts) => new Date(iso).toLocaleString(undefined, opts),
  fmtMs: (ms, opts) => new Date(ms).toLocaleString(undefined, opts),
  suffix: '',
  now: Date.now(),
});
