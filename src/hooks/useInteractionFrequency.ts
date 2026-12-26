import { useCallback, useState } from 'react';

const memoryCounts = new Map<string, number>();

function readInitialCount(key: string): number {
  const cached = memoryCounts.get(key);
  if (typeof cached === 'number') return cached;
  try {
    const raw = window.sessionStorage.getItem(`hac_freq_${key}`);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    const safe = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    memoryCounts.set(key, safe);
    return safe;
  } catch {
    return 0;
  }
}

function getScale(count: number): number {
  if (count >= 5) return 0.2;
  if (count >= 2) return 0.55;
  return 1;
}

export function useInteractionFrequency(key: string) {
  const [count, setCount] = useState<number>(() => readInitialCount(key));

  const record = useCallback(() => {
    const next = readInitialCount(key) + 1;
    memoryCounts.set(key, next);
    try {
      window.sessionStorage.setItem(`hac_freq_${key}`, String(next));
    } catch {
      // sessionStorage may be unavailable
    }
    setCount(next);
    return next;
  }, [key]);

  const scale = getScale(count);

  const durationMs = useCallback(
    (baseMs: number) => Math.max(40, Math.round(baseMs * scale)),
    [scale]
  );

  const motionStyle = { ['--motion-scale' as string]: scale } as React.CSSProperties;

  return { count, scale, durationMs, motionStyle, record };
}
