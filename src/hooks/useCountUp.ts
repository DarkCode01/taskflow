"use client";

import { useEffect, useRef, useState } from "react";

/** Animates a number from 0 to `value` on mount / when value changes. */
export function useCountUp(value: number, duration = 900): number {
  const [display, setDisplay] = useState(0);
  const frame = useRef<number | null>(null);
  const from = useRef(0);

  useEffect(() => {
    const start = performance.now();
    const startValue = from.current;
    const delta = value - startValue;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(Math.round(startValue + delta * eased));
      if (t < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        from.current = value;
      }
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [value, duration]);

  return display;
}
