// src/hooks/index.js — lightweight UI hooks

import { useState, useEffect, useCallback, useRef } from 'react';

/* ── Toast ── */
export function useToast() {
  const [msg, setMsg] = useState(null);
  const timerRef = useRef(null);
  const show = useCallback((m, ms = 2600) => {
    setMsg(m);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMsg(null), ms);
  }, []);
  return [msg, show];
}

/* ── Tehran clock (use inside Hero only to avoid root re-renders) ── */
export function useTehranClock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const fmt = () => new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tehran',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}
