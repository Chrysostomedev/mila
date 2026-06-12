"use client";

import { useEffect, useRef, useState } from 'react';
import { mockPartenaires, Partenaire } from '../../lib/data/mockData';

const partnerColors = [
  '#E8520A', '#1B6B3A', '#C8940A', '#0D0D0D', '#E8520A', '#1B6B3A',
];

function PartnerLogo({ partner, index }: { partner: Partenaire; index: number }) {
  const color = partnerColors[index % partnerColors.length];
  const initials = partner.name
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div
      className="flex-shrink-0 flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-[#0D0D0D]/10 bg-white hover:border-[#E8520A]/30 transition-all duration-300 group min-w-[180px] shadow-sm hover:shadow-md"
      title={partner.name}
    >
      {/* Monogram logo */}
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-black text-white text-sm shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: color }}
      >
        {initials || partner.name[0]}
      </div>
      <span className="font-display text-xs font-bold uppercase tracking-wide text-[#0D0D0D] leading-tight max-w-[100px] truncate">
        {partner.name}
      </span>
    </div>
  );
}

export default function PartnersCarousel() {
  const [partners, setPartners] = useState<Partenaire[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_partenaires');
      if (stored) {
        try { setPartners(JSON.parse(stored)); } catch { setPartners(mockPartenaires); }
      } else {
        setPartners(mockPartenaires);
      }
    }
  }, []);

  // Duplicate items for seamless infinite scroll
  const displayedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-14 overflow-hidden" aria-label="Nos partenaires">
      {/* Header */}
      <div className="text-center mb-10 px-4">
        <p className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E8520A] mb-2">
          Ils nous font confiance
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-[#0D0D0D] tracking-wide">
          Nos Partenaires & Sponsors
        </h2>
      </div>

      {/* Scrolling track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #F5F0E8, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #F5F0E8, transparent)' }} />

        {/* Animated track */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-4 py-2 partners-scroll-track"
            style={{
              width: 'max-content',
            }}
          >
            {displayedPartners.map((partner, i) => (
              <PartnerLogo key={`${partner.id}-${i}`} partner={partner} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-10">
        <a
          href="/front/partenaires"
          className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-[#E8520A] hover:text-[#C4400A] transition-colors group"
        >
          Voir tous les partenaires
          <span className="transition-transform duration-200 group-hover:translate-x-1 inline-block">→</span>
        </a>
      </div>
    </section>
  );
}
