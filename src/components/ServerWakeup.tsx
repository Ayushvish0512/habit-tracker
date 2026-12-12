import { useEffect, useRef, useState, useCallback } from 'react';

const FIRST_PING_DELAY_MS = 2000; // first ping in 2 seconds
const INITIAL_INTERVAL_MS = 10000; // wait 10 sec between pings
const TEN_SECOND_PING_COUNT = 3; // 3 pings at 10s intervals (total 30 sec)
const FAST_INTERVAL_MS = 5000; // then 5s ping
const ESTIMATED_WAKE_MS = 80000; // progress ramp 0% -> 95% across ~80s

type Phase = 'idle' | 'waking' | 'ready';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const HEALTH_ENDPOINT = `${API_BASE}/health`;

function formatElapsed(ms: number): string {
  const total = Math.floor(ms / 1000);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}s`;
}

export function ServerWakeup() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(4);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [lastPingMs, setLastPingMs] = useState<number | null>(null);
  const [nextPingIn, setNextPingIn] = useState<number | null>(null);
  const [statusLabel, setStatusLabel] = useState('SLEEPING');
  const [errorMsg, setErrorMsg] = useState('');

  const phaseRef = useRef<Phase>('idle');
  const startTsRef = useRef<number>(0);
  const intervalMsRef = useRef<number>(INITIAL_INTERVAL_MS);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const pingServer = useCallback(async () => {
    if (phaseRef.current !== 'waking' || inFlightRef.current) return;
    inFlightRef.current = true;
    setStatusLabel('PINGING SERVER');

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const t0 = performance.now();
      const res = await fetch(HEALTH_ENDPOINT, { signal: controller.signal });
      clearTimeout(timeout);
      const rt = Math.round(performance.now() - t0);
      setLastPingMs(rt);
      if (res.ok) {
        setPhase('ready');
        setProgress(100);
        setStatusLabel('SERVER READY');
        setErrorMsg('');
        return;
      }
    } catch {
      // server not up yet
    } finally {
      inFlightRef.current = false;
      if (phaseRef.current === 'waking') setStatusLabel('WAKING SERVER');
    }
  }, []);

  const startWaking = () => {
    if (phase === 'waking' || phase === 'ready') return;
    setPhase('waking');
    setProgress(0);
    setStatusLabel('WAKING SERVER');
    setElapsedMs(0);
    setLastPingMs(null);
    setErrorMsg('');
    setNextPingIn(FIRST_PING_DELAY_MS / 1000);
    startTsRef.current = Date.now();
    intervalMsRef.current = INITIAL_INTERVAL_MS;

    phaseRef.current = 'waking';

    // first ping after 2 seconds
    timerRef.current = setTimeout(() => {
      pingServer();
      setNextPingIn(intervalMsRef.current / 1000);
    }, FIRST_PING_DELAY_MS);

    // after each ping, schedule the next
    const scheduleNext = () => {
      if (phaseRef.current !== 'waking') return;
      // count pings done at the 10s interval phase
      const elapsed = Date.now() - (startTsRef.current || Date.now());
      // We'll use a 10s interval for the first 3 pings after the first, then 5s
      // Simple approach: use setTimeout with the current interval
      timerRef.current = setTimeout(() => {
        pingServer();
        setNextPingIn(intervalMsRef.current / 1000);
      }, intervalMsRef.current);
    };
    // start the 10s interval chain after the first ping fires
    setTimeout(scheduleNext, FIRST_PING_DELAY_MS + INITIAL_INTERVAL_MS);
  };

  // interval management: switch to 5s after the 10s phase
  useEffect(() => {
    if (phase !== 'waking') return;
    const check = setInterval(() => {
      if (phaseRef.current !== 'waking') {
        clearInterval(check);
        return;
      }
      const elapsed = Date.now() - (startTsRef.current || Date.now());
      setElapsedMs(elapsed);
      const frac = Math.min(1, elapsed / ESTIMATED_WAKE_MS);
      setProgress(Math.round(frac * 95));

      // after the first ping + 3 more at 10s intervals, switch to 5s
      // first ping at 2s, then pings at 12, 22, 32 -> after t=32s use 5s
      // We'll approximate: if elapsed > FIRST_PING_DELAY_MS + TEN_SECOND_PING_COUNT * INITIAL_INTERVAL_MS, switch
      if (elapsed > FIRST_PING_DELAY_MS + TEN_SECOND_PING_COUNT * INITIAL_INTERVAL_MS) {
        intervalMsRef.current = FAST_INTERVAL_MS;
      }
    }, 1000);
    return () => clearInterval(check);
  }, [phase]);

  const statusLabelText =
    phase === 'idle' ? 'Server is cold right now' : phase === 'ready' ? 'Server ready' : 'Waking server...';

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="max-w-md mx-auto w-full flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">hub</span>
            </span>
            <span className="font-title text-[16px] leading-[22px] font-semibold tracking-[-0.1px] text-ink">RoutineSync Server Wake-Up</span>
          </div>
        </div>

        {/* Status card */}
        <article className="bg-surface border border-line rounded-2xl p-5 flex flex-col gap-4">
          <span className="font-label text-[12px] leading-4 font-semibold text-ink-2">Server Status</span>
          <h1 className="text-2xl font-bold text-ink tabular-nums">{statusLabelText}</h1>
          <p className="text-sm text-ink-2 leading-relaxed">
            {phase === 'idle'
              ? 'The backend server is cold right now. It will be woken up by pinging its health endpoint.'
              : phase === 'waking'
              ? 'Waking the render server. Pings will continue until the server reports ready.'
              : 'Server is ready and accepting traffic.'}
          </p>

          {/* Progress capsule */}
          <div className="w-full">
            <div className="flex justify-between text-xs text-ink-2 mb-1">
              <span>Wake progress</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-surface-2 border border-line overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, backgroundColor: 'var(--color-primary)' }}
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-danger">{errorMsg}</p>
          )}
        </article>

        {/* Telemetry */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface border border-line rounded-2xl p-4">
            <span className="font-label text-[11px] text-ink-2 block">Time Elapsed</span>
            <span className="text-lg font-bold text-ink tabular-nums">{formatElapsed(elapsedMs)}</span>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-4">
            <span className="font-label text-[11px] text-ink-2 block">Last Ping</span>
            <span className="text-lg font-bold text-ink tabular-nums">{lastPingMs == null ? '— ms' : `${lastPingMs} ms`}</span>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-4">
            <span className="font-label text-[11px] text-ink-2 block">Next Ping In</span>
            <span className="text-lg font-bold text-ink tabular-nums">{nextPingIn == null ? '—' : `${nextPingIn}s`}</span>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-4">
            <span className="font-label text-[11px] text-ink-2 block">Status</span>
            <span className="text-lg font-bold text-ink tabular-nums">{phase === 'idle' ? 'COLD' : phase === 'waking' ? 'WAKING' : 'READY'}</span>
          </div>
        </div>

        {/* CTA */}
        {phase === 'idle' && (
          <button
            type="button"
            onClick={startWaking}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-[14px] leading-5 font-semibold transition-all duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">waving_hand</span>
            Start Waking Render Server
          </button>
        )}
        {phase === 'waking' && (
          <button
            type="button"
            disabled
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface-2 text-ink-2 font-label text-[14px] leading-5 font-semibold cursor-not-allowed"
          >
            Waking server… Next ping in {nextPingIn == null ? '—' : `${nextPingIn}s`}
          </button>
        )}
        {phase === 'ready' && (
          <button
            type="button"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-[14px] leading-5 font-semibold transition-all duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
            Server is Ready
          </button>
        )}
      </div>
    </div>
  );
}
