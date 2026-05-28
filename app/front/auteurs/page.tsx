"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { mockAuteurs } from '../../../lib/data/mockData';
import { ArrowRight, Globe, Search, BookOpen } from 'lucide-react';

export default function AuteursPage() {
  const [filter, setFilter] = useState<'Tous' | 'Côte d\'Ivoire' | 'Gabon'>('Tous');
  const [search, setSearch] = useState('');

  const filteredAuteurs = mockAuteurs.filter((a) => {
    const matchesCountry = filter === 'Tous' || a.country === filter;
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || 
                          a.genre.toLowerCase().includes(search.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 space-y-16">
      {/* Editorial Header */}
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-end border-b-4 border-black pb-10">
        <div className="space-y-6">
          <div className="badge-honneur badge-orange text-xs">MILA #9 — Invités d&apos;Honneur</div>
          <h1 className="text-6xl sm:text-7xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
            Les Voix de la <br />
            <span className="text-[#e8520a] relative inline-block">
              Littérature
              <span className="absolute left-0 right-0 -bottom-2 h-3 bg-[#1b6b3a] -z-10 transform -rotate-1"></span>
            </span>
          </h1>
          <p className="text-lg text-[#5c5c5c] font-body max-w-xl leading-relaxed">
            Plongez dans les univers littéraires des auteurs d&apos;Afrique subsaharienne et d&apos;ailleurs. Rencontres, signatures et débats insolites avec les plumes marquantes de l&apos;année.
          </p>
        </div>
        
        {/* Total Badge */}
        <div className="bg-[#1b6b3a] text-white p-6 rounded-tr-[3rem] border-2 border-black shadow-[6px_6px_0px_0px_#0d0d0d] flex flex-col justify-between h-40">
          <span className="font-mono text-sm uppercase tracking-widest text-[#f5f0e8]/80">Sélection 2026</span>
          <div className="text-5xl font-black font-display">{mockAuteurs.length} Auteurs</div>
        </div>
      </div>

      {/* Atypical Filter Deck & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#ede7da] p-6 border-2 border-black rounded-3xl">
        {/* Country buttons */}
        <div className="flex flex-wrap gap-3">
          {(['Tous', 'Côte d\'Ivoire', 'Gabon'] as const).map((country) => (
            <button
              key={country}
              onClick={() => setFilter(country)}
              className={`px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 border-2 border-black rounded-xl ${
                filter === country
                  ? 'bg-[#e8520a] text-white shadow-[3px_3px_0px_0px_#0d0d0d] -translate-x-0.5 -translate-y-0.5'
                  : 'bg-white text-[#0d0d0d] hover:bg-neutral-50 hover:translate-y-px'
              }`}
            >
              {country === 'Tous' ? 'Toutes nationalités' : country}
            </button>
          ))}
        </div>

        {/* Custom Search bar */}
        <div className="relative md:w-80">
          <input
            type="text"
            placeholder="Rechercher un auteur, un genre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 pl-10 text-sm font-semibold placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#e8520a]"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#5c5c5c]" />
        </div>
      </div>

      {/* Asymmetric Authors Grid */}
      {filteredAuteurs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAuteurs.map((auteur, index) => {
            // Give different cards different background templates to look atypical and organic
            const styles = [
              {
                bg: 'bg-white',
                border: 'rounded-tr-[4rem] rounded-bl-[4rem]',
                badgeColor: 'badge-orange',
                accentColor: 'text-[#e8520a]'
              },
              {
                bg: 'bg-[#fcfaf7]',
                border: 'rounded-tl-[4rem] rounded-br-[4rem]',
                badgeColor: 'badge-green',
                accentColor: 'text-[#1b6b3a]'
              },
              {
                bg: 'bg-white',
                border: 'rounded-br-[4rem] rounded-bl-[4rem]',
                badgeColor: 'badge-black',
                accentColor: 'text-[#0d0d0d]'
              }
            ];
            const design = styles[index % styles.length];

            return (
              <article 
                key={auteur.id} 
                className={`${design.bg} ${design.border} border-2 border-black p-8 shadow-[8px_8px_0px_0px_#0d0d0d] hover:shadow-[12px_12px_0px_0px_#0d0d0d] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden`}
              >
                {/* Visual Background Stripe */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#e8520a] via-[#1b6b3a] to-[#c8940a]" />

                <div className="space-y-4">
                  {/* Category & Origin */}
                  <div className="flex items-center justify-between">
                    <span className={`badge-honneur ${design.badgeColor} text-[10px]`}>
                      {auteur.genre.split(' / ')[0]}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#5c5c5c]">
                      <Globe className="w-3.5 h-3.5" />
                      <span>{auteur.country}</span>
                    </div>
                  </div>

                  {/* Name and Image Container */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full border-2 border-black overflow-hidden bg-[#ede7da] shrink-0">
                      <Image 
                        src={auteur.avatar} 
                        alt={auteur.name} 
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
                        {auteur.name}
                      </h2>
                      <p className="text-xs text-[#5c5c5c] font-mono">{auteur.genre}</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-sm font-body text-[#5c5c5c] leading-relaxed line-clamp-3">
                    {auteur.bio}
                  </p>
                </div>

                {/* Bottom interactive section */}
                <div className="space-y-4 pt-4 border-t border-black/[.06]">
                  <div className="flex items-start gap-2 text-xs">
                    <BookOpen className="w-4 h-4 text-[#e8520a] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-[#0d0d0d] font-display uppercase tracking-wider text-[10px]">Ouvrage Phare</span>
                      <span className="font-body text-[#5c5c5c] italic">{auteur.featuredBook}</span>
                    </div>
                  </div>

                  <Link 
                    href={`/front/auteurs/${auteur.slug}`}
                    className="flex items-center justify-between w-full px-4 py-3 bg-[#0d0d0d] text-white hover:bg-[#e8520a] text-xs font-bold uppercase tracking-wider font-display rounded-xl transition duration-200"
                  >
                    <span>Découvrir le portrait</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed border-black/[.15] rounded-3xl space-y-4">
          <p className="text-xl font-bold font-display text-[#5c5c5c]">Aucun auteur ne correspond à vos critères.</p>
          <button 
            onClick={() => { setFilter('Tous'); setSearch(''); }}
            className="btn-outline text-xs"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
