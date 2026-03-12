"use client";

import { useEffect, useRef, useState } from "react";

const TICK_MS = 300;
const COMPLETION_DELAY_MS = 700;

const incrementProgress = (current: number) => {
  const step = (99 - current) * 0.02;
  return Math.min(current + step, 99);
};

export function useAnalysisProgress(loading: boolean) {
  const [progress, setProgress] = useState(0);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (loading) {
      hasStartedRef.current = true;
      setProgress(1);
      const interval = setInterval(() => setProgress(incrementProgress), TICK_MS);
      return () => clearInterval(interval);
    }

    if (!hasStartedRef.current) return;

    setProgress(100);
    const timeout = setTimeout(() => {
      setProgress(0);
      hasStartedRef.current = false;
    }, COMPLETION_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [loading]);

  return progress;
}
