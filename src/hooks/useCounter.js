import { useEffect, useState } from "react";

// Custom hook: "1200+" kabi qiymatni 0 dan sanab chiqadi
export default function useCounter(raw, active, duration = 1400) {
  const m = String(raw).match(/^([\d.]+)(.*)$/);
  const target = m ? parseFloat(m[1]) : null;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active || target === null) return;
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / duration, 1);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  if (target === null) return raw;
  return (Number.isInteger(target) ? Math.round(n) : n.toFixed(1)) + suffix;
}
