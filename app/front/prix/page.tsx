"use client";

import { mockPrixMila } from '../../../lib/data/mockData';
import { Trophy, Award, Users, BookOpen, Star } from 'lucide-react';

export default function PrixPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="badge-honneur badge-orange text-xs">Palmarès & Distinctions</span>
        <h1 className="text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
          Les Prix Littéraires
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body">
          Découvrez les prix décernés durant le salon MILA #9 pour célébrer l&apos;excellence, l&apos;audace et les révélations de la littérature contemporaine.
        </p>
      </div>

      {/* Grand Awards Layout */}
      <div className="grid lg:grid-cols-2 gap-12">
        {mockPrixMila.map((prix, index) => {
          // Asymmetric design differences
          const isOdd = index % 2 !== 0;
          const bgTheme = isOdd ? 'bg-[#ede7da]' : 'bg-white';
          
          return (
            <div 
              key={prix.id}
              className={`${bgTheme} border-4 border-black rounded-[2.5rem] p-8 sm:p-10 shadow-[8px_8px_0px_0px_#0d0d0d] flex flex-col justify-between space-y-8`}
            >
              <div className="space-y-6">
                {/* Badge and Trophy */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-[#e8520a] rounded-2xl border-2 border-black text-white">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <span className="badge-honneur badge-black text-[9px] uppercase">Sélection Officielle 2026</span>
                </div>

                {/* Title and Description */}
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black font-display uppercase leading-tight text-black">
                    {prix.name}
                  </h2>
                  <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">
                    {prix.description}
                  </p>
                </div>

                {/* Nominees List */}
                <div className="space-y-4 pt-4 border-t border-black/[.08]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] font-bold block">
                    Ouvrages Nommés en Compétition
                  </span>
                  
                  <div className="space-y-3">
                    {prix.nominees.map((nominee, idx) => (
                      <div 
                        key={idx}
                        className="bg-[#f5f0e8] border-2 border-black rounded-xl p-4 flex justify-between items-center gap-4 hover:translate-x-1 transition-transform"
                      >
                        <div className="flex gap-3 items-center">
                          <BookOpen className="w-4 h-4 text-[#1b6b3a] shrink-0" />
                          <div className="space-y-0.5">
                            <h4 className="text-sm font-bold font-display uppercase tracking-wide leading-tight">
                              {nominee.book}
                            </h4>
                            <p className="text-[11px] font-body text-[#5c5c5c]">
                              Par {nominee.author}
                            </p>
                          </div>
                        </div>
                        <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center shrink-0">
                          <span className="text-[9px] font-mono font-bold">{idx + 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Past Winner Banner */}
              {prix.winner2025 && (
                <div className="bg-[#c8940a]/10 border-2 border-[#c8940a]/30 p-4 rounded-xl flex items-center gap-3">
                  <Award className="w-5 h-5 text-[#c8940a] shrink-0" />
                  <div className="text-xs">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#c8940a] font-bold block">
                      Lauréat Édition 2025
                    </span>
                    <span className="font-body text-[#0d0d0d]">
                      {prix.winner2025}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Jury Homage block */}
      <section className="bg-[#0d0d0d] text-white p-8 sm:p-12 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_#e8520a] grid lg:grid-cols-[1.5fr_2fr] gap-8 items-center">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#e8520a]" />
            <h3 className="font-display font-bold uppercase tracking-wider text-xs text-[#a8a8a8]">
              Le Grand Jury MILA
            </h3>
          </div>
          <h4 className="text-3xl font-black font-display uppercase leading-tight">
            Des personnalités indépendantes du monde littéraire
          </h4>
          <p className="text-xs text-[#d8d4ca] font-body leading-relaxed">
            Composé d&apos;universitaires, de critiques littéraires et d&apos;écrivains reconnus, le jury délibère de manière indépendante pour décerner les distinctions durant la cérémonie officielle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="border border-white/10 p-4 rounded-xl space-y-1">
            <span className="font-display font-bold text-sm uppercase">Bessora</span>
            <span className="block text-[10px] font-mono text-[#a8a8a8]">Présidente du Jury 2026</span>
          </div>
          <div className="border border-white/10 p-4 rounded-xl space-y-1">
            <span className="font-display font-bold text-sm uppercase">Gauz</span>
            <span className="block text-[10px] font-mono text-[#a8a8a8]">Secrétaire Général</span>
          </div>
          <div className="border border-white/10 p-4 rounded-xl space-y-1">
            <span className="font-display font-bold text-sm uppercase">Yassin Diallo</span>
            <span className="block text-[10px] font-mono text-[#a8a8a8]">Critique d&apos;Art</span>
          </div>
          <div className="border border-white/10 p-4 rounded-xl space-y-1">
            <span className="font-display font-bold text-sm uppercase">Charline Effah</span>
            <span className="block text-[10px] font-mono text-[#a8a8a8]">Représentante Diaspora</span>
          </div>
        </div>
      </section>
    </div>
  );
}
