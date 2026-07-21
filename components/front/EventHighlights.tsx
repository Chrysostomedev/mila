import Link from 'next/link';
import {
  CalendarDays, Globe2, PenLine, MapPin, ArrowRight,
} from 'lucide-react';

const highlights = [
  {
    Icon: CalendarDays,
    label: '23 — 25 Juillet 2026',
    desc: 'Trois jours de littérature et d\'arts vivants',
    color: '#E8520A',
  },
  {
    Icon: Globe2,
    label: 'Pays à l\'honneur : Le Gabon',
    desc: 'Une délégation d\'auteurs, artistes et culturels gabonais',
    color: '#1B6B3A',
  },
  {
    Icon: PenLine,
    label: 'Anzata Ouattara',
    desc: 'Auteure ivoirienne à l\'honneur — icône de la nouvelle',
    color: '#C8940A',
  },
  {
    Icon: MapPin,
    label: 'Bibliothèque H. Aka-Anghui',
    desc: 'Port-Bouët, Abidjan — Côte d\'Ivoire',
    color: '#0D0D0D',
  },
];

export default function EventHighlights() {
  return (
    <section className="relative py-14 overflow-hidden">
      {/* Background stripe pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #0D0D0D 0, #0D0D0D 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Decorative top bar */}
      <div
        className="h-1 w-full mb-12"
        style={{
          background:
            'repeating-linear-gradient(90deg, #E8520A 0, #E8520A 8px, #0D0D0D 8px, #0D0D0D 16px)',
        }}
      />

      {/* Badge */}
      <div className="text-center mb-10 px-4">
        <span
          className="inline-block font-display text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-sm border text-[#E8520A] border-[#E8520A]/30 bg-[#E8520A]/5"
        >
          MILA #9 — 2026
        </span>
        <h2
          className="mt-3 font-display font-black uppercase text-[#0D0D0D] leading-none tracking-tight"
          style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)' }}
        >
          Ressusciter le Futur — Visualiser le Passé
        </h2>
        <p className="mt-3 font-body text-sm text-[#5C5C5C] max-w-lg mx-auto leading-relaxed">
          Le thème de cette 9ème édition invite à un dialogue profond entre mémoire collective et visions d'avenir à travers la plume des auteurs africains.
        </p>
      </div>

      {/* Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-[#0D0D0D] rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_#0D0D0D]">
        {highlights.map((h, i) => {
          const Icon = h.Icon;
          return (
            <div
              key={i}
              className="group relative flex flex-col gap-3 p-6 bg-white hover:bg-[#0D0D0D] transition-colors duration-300 border-r border-[#0D0D0D] last:border-r-0 border-b lg:border-b-0 cursor-default"
            >
              {/* Accent top bar */}
              <div
                className="h-1 w-10 rounded-full mb-1 transition-all duration-300 group-hover:w-full"
                style={{ background: h.color }}
              />

              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                style={{ background: h.color }}
              >
                <Icon className="w-5 h-5" />
              </div>

              {/* Label */}
              <p className="font-display text-sm font-bold uppercase tracking-wide text-[#0D0D0D] group-hover:text-white leading-tight transition-colors duration-300">
                {h.label}
              </p>

              {/* Desc */}
              <p className="font-body text-[11px] text-[#5C5C5C] group-hover:text-white/70 leading-relaxed transition-colors duration-300">
                {h.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* CTA row */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
        <Link
          href="/front/programme"
          className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-sm bg-[#E8520A] text-white hover:bg-[#C4400A] transition shadow-[3px_3px_0px_0px_#0D0D0D] hover:shadow-[5px_5px_0px_0px_#0D0D0D] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none"
        >
          Découvrir le programme
          <ArrowRight className="w-4 h-4" />
        </Link>
        {/* <Link
          href="/front/inscription"
          className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-sm bg-white text-[#0D0D0D] border-2 border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition shadow-[3px_3px_0px_0px_#0D0D0D] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
        >
          S'inscrire gratuitement
        </Link> */} 
      </div>

      {/* Decorative bottom bar */}
      <div
        className="h-1 w-full mt-12"
        style={{
          background:
            'repeating-linear-gradient(90deg, #1B6B3A 0, #1B6B3A 8px, #0D0D0D 8px, #0D0D0D 16px)',
        }}
      />
    </section>
  );
}
