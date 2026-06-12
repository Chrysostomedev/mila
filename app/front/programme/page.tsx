"use client";

import { useState, useEffect } from 'react';
import { mockSessions, Session } from '../../../lib/data/mockData';
import { Calendar, MapPin, Users, Sparkles } from 'lucide-react';

export default function ProgrammePage() {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(1);
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_sessions');
      if (stored) {
        setSessions(JSON.parse(stored));
      } else {
        setSessions(mockSessions);
      }
    }
  }, []);

  const daysInfo = [
    { num: 1, label: 'Jour 1 — Jeudi 23 Juillet', theme: 'Hommage & Traditions' },
    { num: 2, label: 'Jour 2 — Vendredi 24 Juillet', theme: 'Débats & Écriture' },
    { num: 3, label: 'Jour 3 — Samedi 25 Juillet', theme: 'Clôture & Révélations' },
  ];

  // Filter sessions by day
  const dailySessions = sessions.filter((s) => s.day === activeDay);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-12">
      {/* Title */}
      <div className="space-y-4">
        <div className="badge-honneur badge-orange">Calendrier Officiel</div>
        <h1 className="text-4xl font-black font-display uppercase tracking-wider text-[#0d0d0d] title-bar">
          Programme du Festival
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body max-w-2xl leading-relaxed">
          Explorez les trois jours de rencontres, de tables rondes thématiques et d'ateliers créatifs organisés à la Bibliothèque Hortense Aka-Anghui de Port-Bouët.
        </p>
      </div>

      {/* Tabs / Days selectors */}
      <div className="grid sm:grid-cols-3 gap-4 border-b border-black/[.08] pb-6">
        {daysInfo.map((d) => (
          <button
            key={d.num}
            onClick={() => setActiveDay(d.num as any)}
            className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
              activeDay === d.num
                ? 'bg-[#0d0d0d] text-white border-transparent shadow-lg shadow-black/10'
                : 'bg-white text-[#0d0d0d] border-black/[.06] hover:bg-[#f5f0e8]/50'
            }`}
          >
            <div className="flex items-center gap-2">
              <Calendar className={`w-4 h-4 ${activeDay === d.num ? 'text-[#e8520a]' : 'text-[#5c5c5c]'}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider">MILA 2026</span>
            </div>
            <p className="mt-2 text-sm font-bold font-display uppercase tracking-wide">
              {d.label}
            </p>
            <p className={`text-xs mt-1 font-body ${activeDay === d.num ? 'text-[#a8a8a8]' : 'text-[#5c5c5c]'}`}>
              Thème : {d.theme}
            </p>
          </button>
        ))}
      </div>

      {/* Timeline sessions list */}
      <div className="relative border-l-2 border-black/[.08] ml-3 pl-8 py-4 space-y-10">
        {dailySessions.map((session) => {
          const typeColors = {
            'Table ronde': 'bg-[#c8940a]/10 text-[#c8940a] border-[#c8940a]/20',
            Atelier: 'bg-[#1b6b3a]/10 text-[#1b6b3a] border-[#1b6b3a]/20',
            Conférence: 'bg-[#e8520a]/10 text-[#e8520a] border-[#e8520a]/20',
            Dédicace: 'bg-[#5c5c5c]/10 text-[#5c5c5c] border-black/[.08]',
            Performance: 'bg-[#0d0d0d]/10 text-[#0d0d0d] border-black/[.1]',
          };

          return (
            <div key={session.id} className="relative group">
              {/* Bullet node */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#f5f0e8] border-2 border-[#e8520a] group-hover:bg-[#e8520a] transition duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d] group-hover:bg-white" />
              </div>

              {/* Session card */}
              <div className="grid md:grid-cols-[1fr_2.5fr] gap-6 bg-white rounded-3xl p-8 border border-black/[.06] shadow-sm hover:shadow-md transition duration-300">
                {/* Time & Venue */}
                <div className="space-y-3">
                  <span className="text-xl font-bold font-display tracking-wider text-[#e8520a]">
                    {session.time}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[#5c5c5c] font-body">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#1b6b3a]" />
                    <span>{session.location}</span>
                  </div>
                  <div>
                    <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-full border ${typeColors[session.type]}`}>
                      {session.type}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-display uppercase tracking-wide text-[#0d0d0d] group-hover:text-[#e8520a] transition">
                    {session.title}
                  </h3>
                  <p className="text-sm text-[#5c5c5c] font-body leading-relaxed">
                    {session.description}
                  </p>

                  {/* Intervenants */}
                  <div className="pt-3 border-t border-black/[.04] flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#5c5c5c] uppercase tracking-wider">
                      <Users className="w-3.5 h-3.5" />
                      <span>Intervenants :</span>
                    </div>
                    {session.speakers.map((sp, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-3 py-1 bg-[#f5f0e8] text-[#0d0d0d] rounded-lg font-body"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Helper Banner */}
      <section className="bg-white rounded-3xl p-8 border border-black/[.06] shadow-sm text-center max-w-xl mx-auto space-y-4">
        <Sparkles className="w-8 h-8 text-[#e8520a] mx-auto" />
        <h3 className="text-lg font-bold font-display uppercase tracking-wide">
          Vous voulez participer aux ateliers ?
        </h3>
        <p className="text-xs text-[#5c5c5c] font-body">
          Le nombre de places pour les ateliers d'écriture est limité à 25 participants. Veuillez réserver votre badge d'accès en ligne dès aujourd'hui.
        </p>
        <div>
          <a
            href="/front/inscription"
            className="inline-flex items-center rounded-full bg-[#0d0d0d] hover:bg-[#e8520a] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider font-display transition"
          >
            S'inscrire maintenant
          </a>
        </div>
      </section>
    </div>
  );
}
