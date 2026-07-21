"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Search, BookOpen, Star, Quote } from 'lucide-react';
import { getAllAuteurs } from '@/lib/services/auteurs';
import type { Auteur } from '@/lib/types';

export default function AuteursPage() {
  const [auteurs,  setAuteurs]  = useState<Auteur[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [filter,   setFilter]   = useState('Tous');

  useEffect(() => {
    getAllAuteurs()
      .then(setAuteurs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const featuredAuteur = auteurs.find(a => a.est_auteur_honneur);
  const otherAuteurs   = auteurs.filter(a => !a.est_auteur_honneur);

  // Pays uniques pour le filtre
  const paysList = ['Tous', ...Array.from(new Set(auteurs.map(a => a.pays_id).filter(Boolean)))];

  const filteredAuteurs = otherAuteurs.filter(a => {
    const matchesPays   = filter === 'Tous' || a.pays_id === filter;
    const matchesSearch = `${a.prenom} ${a.nom}`.toLowerCase().includes(search.toLowerCase())
                       || a.genre_litteraire.join(' ').toLowerCase().includes(search.toLowerCase());
    return matchesPays && matchesSearch;
  });

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10 h-10 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 space-y-16">
      {/* Header */}
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-end border-b-4 border-black pb-10">
        <div className="space-y-6">
          <div className="badge-honneur badge-orange text-xs">MILA #9 — Invités d&apos;Honneur</div>
          <h1 className="text-6xl sm:text-7xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
            Les Voix de la <br />
            <span className="text-[#e8520a] relative inline-block">
              Littérature
              <span className="absolute left-0 right-0 -bottom-2 h-3 bg-[#1b6b3a] -z-10 transform -rotate-1" />
            </span>
          </h1>
          <p className="text-lg text-[#5c5c5c] font-body max-w-xl leading-relaxed">
            Plongez dans les univers littéraires des auteurs d&apos;Afrique subsaharienne et d&apos;ailleurs.
          </p>
        </div>
        <div className="bg-[#1b6b3a] text-white p-6 rounded-tr-[3rem] border-2 border-black shadow-[6px_6px_0px_0px_#0d0d0d] flex flex-col justify-between h-40">
          <span className="font-mono text-sm uppercase tracking-widest text-[#f5f0e8]/80">Sélection 2026</span>
          <div className="text-5xl font-black font-display">{auteurs.length} Auteurs</div>
        </div>
      </div>

      {/* Auteure à l'honneur */}
      {featuredAuteur && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] border-4 border-black shadow-[12px_12px_0px_0px_#E8520A]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#E8520A]/10 via-[#F5F0E8] to-[#C8940A]/15" />
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#E8520A] via-[#C8940A] to-[#1B6B3A]" />

          <div className="relative grid lg:grid-cols-[1fr_1.5fr] gap-0">
            <div className="relative aspect-[3/4] lg:aspect-auto min-h-[400px]">
              {featuredAuteur.photo_url ? (
                <img src={featuredAuteur.photo_url} alt={`${featuredAuteur.prenom} ${featuredAuteur.nom}`}
                  className="w-full h-full object-cover absolute inset-0" />
              ) : (
                <div className="absolute inset-0 bg-[#ede7da] flex items-center justify-center">
                  <span className="text-6xl font-black text-[#e8520a] font-display">{featuredAuteur.nom[0]}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F5F0E8]/30 hidden lg:block" />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
                className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-[#E8520A] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white border-2 border-black shadow-[3px_3px_0px_0px_#0d0d0d]">
                <Star className="w-3.5 h-3.5 fill-white" />
                Auteur à l&apos;honneur
              </motion.div>
            </div>

            <div className="relative p-8 sm:p-10 lg:p-14 flex flex-col justify-center space-y-8">
              <motion.span initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8520A] font-bold">
                MILA #9 — Édition 2026
              </motion.span>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }} className="space-y-2">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
                  {featuredAuteur.prenom} {featuredAuteur.nom}
                </h2>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-16 bg-gradient-to-r from-[#E8520A] to-[#C8940A] rounded-full" />
                  <div className="flex items-center gap-1 text-xs font-mono text-[#5c5c5c]">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{featuredAuteur.pays_id}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="relative bg-[#E8520A]/[0.06] border-l-4 border-[#E8520A] rounded-r-2xl p-5">
                <Quote className="absolute -top-2 -left-1 w-6 h-6 text-[#E8520A]/30 rotate-180" />
                <p className="text-lg sm:text-xl font-display italic text-[#0d0d0d] leading-relaxed">
                  {featuredAuteur.biographie}
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {featuredAuteur.oeuvres[0] && (
                  <div className="flex items-center gap-2 text-xs bg-white/80 px-4 py-3 rounded-xl border-2 border-black/10">
                    <BookOpen className="w-4 h-4 text-[#E8520A] shrink-0" />
                    <div>
                      <span className="font-semibold block text-[#0d0d0d] font-display uppercase tracking-wider text-[10px]">Ouvrage Phare</span>
                      <span className="font-body text-[#5c5c5c] italic">{featuredAuteur.oeuvres[0]}</span>
                    </div>
                  </div>
                )}
                <Link href={`/front/auteurs/${featuredAuteur.slug}`}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#0d0d0d] text-white font-display text-xs font-bold uppercase tracking-wider rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#E8520A] hover:shadow-[6px_6px_0px_0px_#E8520A] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200">
                  Découvrir le portrait <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Filtres */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#ede7da] p-6 border-2 border-black rounded-3xl">
        <div className="flex flex-wrap gap-3">
          {paysList.map(p => (
            <button key={p} onClick={() => setFilter(p)}
              className={`px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 border-2 border-black rounded-xl ${
                filter === p ? 'bg-[#e8520a] text-white shadow-[3px_3px_0px_0px_#0d0d0d] -translate-x-0.5 -translate-y-0.5' : 'bg-white text-[#0d0d0d] hover:bg-neutral-50'
              }`}>
              {p === 'Tous' ? 'Toutes nationalités' : p}
            </button>
          ))}
        </div>
        <div className="relative md:w-80">
          <input type="text" placeholder="Rechercher un auteur, un genre..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 pl-10 text-sm font-semibold placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#e8520a]" />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#5c5c5c]" />
        </div>
      </div>

      {/* Grille auteurs */}
      {filteredAuteurs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAuteurs.map((auteur, index) => {
            const styles = [
              { bg: 'bg-white',      border: 'rounded-tr-[4rem] rounded-bl-[4rem]', badgeColor: 'badge-orange', accentColor: 'text-[#e8520a]' },
              { bg: 'bg-[#fcfaf7]', border: 'rounded-tl-[4rem] rounded-br-[4rem]', badgeColor: 'badge-green',  accentColor: 'text-[#1b6b3a]' },
              { bg: 'bg-white',      border: 'rounded-br-[4rem] rounded-bl-[4rem]', badgeColor: 'badge-black',  accentColor: 'text-[#0d0d0d]' },
            ];
            const design = styles[index % styles.length];
            return (
              <article key={auteur.id}
                className={`${design.bg} ${design.border} border-2 border-black p-8 shadow-[8px_8px_0px_0px_#0d0d0d] hover:shadow-[12px_12px_0px_0px_#0d0d0d] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden`}>
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#e8520a] via-[#1b6b3a] to-[#c8940a]" />
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`badge-honneur ${design.badgeColor} text-[10px]`}>
                      {auteur.genre_litteraire[0] ?? 'Littérature'}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#5c5c5c]">
                      <Globe className="w-3.5 h-3.5" />
                      <span>{auteur.pays_id}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full border-2 border-black overflow-hidden bg-[#ede7da] shrink-0">
                      {auteur.photo_url ? (
                        <img src={auteur.photo_url} alt={`${auteur.prenom} ${auteur.nom}`} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl font-black text-[#e8520a]">{auteur.nom[0]}</div>
                      )}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
                        {auteur.prenom} {auteur.nom}
                      </h2>
                      <p className="text-xs text-[#5c5c5c] font-mono">{auteur.genre_litteraire.join(' / ')}</p>
                    </div>
                  </div>
                  <p className="text-sm font-body text-[#5c5c5c] leading-relaxed line-clamp-3">{auteur.biographie}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-black/[.06]">
                  {auteur.oeuvres[0] && (
                    <div className="flex items-start gap-2 text-xs">
                      <BookOpen className="w-4 h-4 text-[#e8520a] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block text-[#0d0d0d] font-display uppercase tracking-wider text-[10px]">Ouvrage Phare</span>
                        <span className="font-body text-[#5c5c5c] italic">{auteur.oeuvres[0]}</span>
                      </div>
                    </div>
                  )}
                  <Link href={`/front/auteurs/${auteur.slug}`}
                    className="flex items-center justify-between w-full px-4 py-3 bg-[#0d0d0d] text-white hover:bg-[#e8520a] text-xs font-bold uppercase tracking-wider font-display rounded-xl transition duration-200">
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
          <button onClick={() => { setFilter('Tous'); setSearch(''); }} className="btn-outline text-xs">
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}