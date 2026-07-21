'use client';
import { useEffect, useState } from 'react';

export default function Countdown({ target }: { target: string }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(target).getTime() - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const items = [
    { v: t.d, l: 'JOURS' },
    { v: t.h, l: 'HEURE S' },
    { v: t.m, l: 'MIN' },
    { v: t.s, l: 'SECONDES' },
  ];

  return (
    <div className="flex items-center gap-2">
      {items.map(({ v, l }, i) => (
        <div key={l} className="flex items-center gap-2">
          <div className="text-center min-w-[56px]">
            <span className="font-display text-5xl font-bold leading-none text-white tabular-nums">
              {pad(v)}
            </span>
            <div className="mt-1 text-[9px] tracking-[.2em] text-white/35 font-display font-semibold">{l}</div>
          </div>
          {i < 3 && <span className="font-display text-3xl font-bold text-[#E8520A] mb-1 animate-pulse">:</span>}
        </div>
      ))}
    </div>
  );
}