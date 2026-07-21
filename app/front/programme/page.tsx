"use client";

import { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Sparkles } from 'lucide-react';
import { getAllActivites } from '@/lib/services/programme';
import type { Activite, TypeActivite } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';

// Mapping TypeActivite → label lisible + couleur
const TYPE_CONFIG: Record<TypeActivite, { label: string; color: string }> = {
  exposition:               { label: 'Exposition',       color: 'bg-blue-100 text-blue-700 border-blue-200' },
  rencontre_professionnelle:{ label: 'Rencontre Pro',    color: 'bg-purple-100 text-purple-700 border-purple-200' },
  panel:                    { label: 'Table ronde',      color: 'bg-[#c8940a]/10 text-[#c8940a] border-[#c8940a]/20' },
  cafe_litteraire:          { label: 'Café littéraire',  color: 'bg-[#1b6b3a]/10 text-[#1b6b3a] border-[#1b6b3a]/20' },
  distinction:              { label: 'Performance',      color: 'bg-[#0d0d0d]/10 text-[#0d0d0d] border-black/[.1]' },
  activite_touristique:     { label: 'Activité',         color: 'bg-teal-100 text-teal-700 border-teal-200' },
};

function fmtHeure(ts: Timestamp) {
  return ts?.toDate?.()?.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) ?? '—';
}

function fmtDateLabel(ts: Timestamp) {
  return ts?.toDate?.()?.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) ?? '';
}

const DAYS_INFO = [
  { label: 'Jour 1 — Jeudi 23 Juillet',   theme: 'Hommage & Traditions',    date: '2026-07-23' },
  { label: 'Jour 2 — Vendredi 24 Juillet', theme: 'Débats & Écriture',        date: '2026-07-24' },
  { label: 'Jour 3 — Samedi 25 Juillet',   theme: 'Clôture & Révélations',    date: '2026-07-25' },
];

export default function ProgrammePage() {
  const [activites,  setActivites]  = useState<Activite[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [activeDay,  setActiveDay]  = useState(0); // index 0,1,2

  useEffect(() => {
    getAllActivites()
      .then(data => setActivites(data.filter(a => a.publie)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Grouper par jour selon la date de début
  const activitesDuJour = activites.filter(a => {
    if (!a.date_debut?.toDate) return false;
    const d = a.date_debut.toDate();
    const targetDate = DAYS_INFO[activeDay].date;
    const ymd = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    return ymd === targetDate;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="badge-honneur badge-orange">Calendrier Officiel</div>
        <h1 className="text-4xl font-black font-display uppercase tracking-wider text-[#0d0d0d] title-bar">
          Programme du Festival
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body max-w-2xl leading-relaxed">
          Explorez les trois jours de rencontres, de tables rondes thématiques et d&apos;ateliers créatifs organisés à la Bibliothèque Hortense Aka-Anghui de Port-Bouët.
        </p>
      </div>

      {/* Day Tabs */}
      <div className="grid sm:grid-cols-3 gap-4 border-b border-black/[.08] pb-6">
        {DAYS_INFO.map((d, i) => (
          <button key={i} onClick={() => setActiveDay(i)}
            className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
              activeDay === i
                ? 'bg-[#0d0d0d] text-white border-transparent shadow-lg shadow-black/10'
                : 'bg-white text-[#0d0d0d] border-black/[.06] hover:bg-[#f5f0e8]/50'
            }`}>
            <div className="flex items-center gap-2">
              <Calendar className={`w-4 h-4 ${activeDay === i ? 'text-[#e8520a]' : 'text-[#5c5c5c]'}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider">MILA 2026</span>
            </div>
            <p className="mt-2 text-sm font-bold font-display uppercase tracking-wide">{d.label}</p>
            <p className={`text-xs mt-1 font-body ${activeDay === i ? 'text-[#a8a8a8]' : 'text-[#5c5c5c]'}`}>
              Thème : {d.theme}
            </p>
          </button>
        ))}
      </div>

      {/* Timeline */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="w-8 h-8 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="relative border-l-2 border-black/[.08] ml-3 pl-8 py-4 space-y-10">
          {activitesDuJour.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#5c5c5c] font-body">Aucune activité publiée pour ce jour.</p>
            </div>
          ) : (
            activitesDuJour.map((activite) => {
              const cfg = TYPE_CONFIG[activite.type] ?? { label: activite.type, color: 'bg-gray-100 text-gray-700 border-gray-200' };
              const heureDebut = fmtHeure(activite.date_debut);
              const heureFin   = fmtHeure(activite.date_fin);

              return (
                <div key={activite.id} className="relative group">
                  {/* Bullet */}
                  <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#f5f0e8] border-2 border-[#e8520a] group-hover:bg-[#e8520a] transition duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d] group-hover:bg-white" />
                  </div>

                  <div className="grid md:grid-cols-[1fr_2.5fr] gap-6 bg-white rounded-3xl p-8 border border-black/[.06] shadow-sm hover:shadow-md transition duration-300">
                    {/* Heure & lieu */}
                    <div className="space-y-3">
                      <span className="text-xl font-bold font-display tracking-wider text-[#e8520a]">
                        {heureDebut} – {heureFin}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[#5c5c5c] font-body">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-[#1b6b3a]" />
                        <span>{activite.lieu}</span>
                      </div>
                      <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-full border ${cfg.color}`}>
                        {cfg.label}
                      </span>
                    </div>

                    {/* Contenu */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold font-display uppercase tracking-wide text-[#0d0d0d] group-hover:text-[#e8520a] transition">
                        {activite.titre}
                      </h3>
                      <p className="text-sm text-[#5c5c5c] font-body leading-relaxed">{activite.description}</p>

                      {activite.intervenants_noms.length > 0 && (
                        <div className="pt-3 border-t border-black/[.04] flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-1 text-[11px] font-mono text-[#5c5c5c] uppercase tracking-wider">
                            <Users className="w-3.5 h-3.5" />
                            <span>Intervenants :</span>
                          </div>
                          {activite.intervenants_noms.map((nom, idx) => (
                            <span key={idx} className="text-xs font-semibold px-3 py-1 bg-[#f5f0e8] text-[#0d0d0d] rounded-lg font-body">
                              {nom}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* CTA */}
      <section className="bg-white rounded-3xl p-8 border border-black/[.06] shadow-sm text-center max-w-xl mx-auto space-y-4">
        <Sparkles className="w-8 h-8 text-[#e8520a] mx-auto" />
        <h3 className="text-lg font-bold font-display uppercase tracking-wide">Vous voulez participer aux ateliers ?</h3>
        <p className="text-xs text-[#5c5c5c] font-body">
          Le nombre de places pour les ateliers d&apos;écriture est limité à 25 participants. Réservez votre badge d&apos;accès dès aujourd&apos;hui.
        </p>
        {/* <a href="/front/inscription"
          className="inline-flex items-center rounded-full bg-[#0d0d0d] hover:bg-[#e8520a] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider font-display transition">
          S&apos;inscrire maintenant
        </a> */}
      </section>
    </div>
  );
}