"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, BookOpen, Star } from 'lucide-react';
import { getAllLivres } from '@/lib/services/livres';
import type { Livre } from '@/lib/types';

const GENRES_ALL = 'Tous';

export default function LibrairiePage() {
  const [livres,  setLivres]  = useState<Livre[]>([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState('');
  const [genre,   setGenre]   = useState(GENRES_ALL);
  const [selected,setSelected]= useState<Livre | null>(null);

  useEffect(() => {
    getAllLivres()
      .then(setLivres)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const genres = [GENRES_ALL, ...Array.from(new Set(livres.map(l => l.genre).filter(Boolean)))];

  const filtered = livres.filter(l => {
    const matchGenre  = genre === GENRES_ALL || l.genre === genre;
    const matchSearch = l.titre.toLowerCase().includes(search.toLowerCase())
                     || l.auteur_nom.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  const featured = livres.filter(l => l.featured);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <div className="badge-honneur badge-orange">Espace Littéraire</div>
        <h1 className="text-4xl sm:text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d] title-bar">
          Librairie du Festival
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body max-w-2xl leading-relaxed">
          Découvrez les ouvrages des auteurs invités au MILA #9. Chaque livre est disponible en dédicace sur place pendant le festival.
        </p>
      </div>

      {/* Featured — mis en avant */}
      {!loading && featured.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b-2 border-black pb-3">
            <Star className="w-5 h-5 text-[#c8940a] fill-[#c8940a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
              Sélection du Commissaire
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((livre, idx) => (
              <div key={livre.id} onClick={() => setSelected(livre)}
                className="bg-white border-2 border-black rounded-[1.5rem] overflow-hidden shadow-[6px_6px_0px_0px_#c8940a] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#c8940a] transition-all duration-300 cursor-pointer group">
                <div className="relative h-56 bg-[#ede7da] border-b-2 border-black overflow-hidden">
                  <img src={livre.couverture_url} alt={livre.titre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-[#c8940a] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg border border-black flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" /> Featured
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-[#5C5C5C]">{livre.genre}</span>
                  <h3 className="font-display font-black uppercase text-sm leading-tight line-clamp-2 text-[#0d0d0d]">{livre.titre}</h3>
                  <p className="text-[11px] font-body text-[#5C5C5C] italic">{livre.auteur_nom}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filtres */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#ede7da] p-6 border-2 border-black rounded-3xl">
        <div className="flex flex-wrap gap-3">
          {genres.map(g => (
            <button key={g} onClick={() => setGenre(g)}
              className={`px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all duration-200 border-2 border-black rounded-xl ${
                genre === g ? 'bg-[#e8520a] text-white shadow-[3px_3px_0px_0px_#0d0d0d] -translate-x-0.5 -translate-y-0.5' : 'bg-white text-[#0d0d0d] hover:bg-neutral-50'
              }`}>
              {g}
            </button>
          ))}
        </div>
        <div className="relative md:w-72">
          <input type="text" placeholder="Titre, auteur..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-xl px-4 py-2.5 pl-10 text-sm font-semibold placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#e8520a]" />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#5c5c5c]" />
        </div>
      </div>

      {/* Catalogue complet */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="w-8 h-8 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-black/[.15] rounded-3xl space-y-4">
          <BookOpen className="w-12 h-12 text-[#5c5c5c]/40 mx-auto" />
          <p className="text-xl font-bold font-display text-[#5c5c5c]">Aucun livre ne correspond.</p>
          <button onClick={() => { setGenre(GENRES_ALL); setSearch(''); }}
            className="px-5 py-2.5 border-2 border-black rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#f5f0e8] transition">
            Réinitialiser
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map(livre => (
            <div key={livre.id} onClick={() => setSelected(livre)}
              className="bg-white border-2 border-black rounded-[1.5rem] overflow-hidden shadow-[6px_6px_0px_0px_#0d0d0d] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#e8520a] transition-all duration-300 cursor-pointer group">
              <div className="relative h-52 bg-[#ede7da] border-b-2 border-black overflow-hidden">
                <img src={livre.couverture_url} alt={livre.titre}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[9px] font-mono uppercase tracking-wider text-[#e8520a] font-bold">{livre.genre}</span>
                <h3 className="font-display font-black uppercase text-sm leading-tight line-clamp-2 text-[#0d0d0d]">{livre.titre}</h3>
                <p className="text-[11px] font-body text-[#5C5C5C] italic">{livre.auteur_nom} · {livre.annee}</p>
                <p className="text-xs text-[#5c5c5c] font-body line-clamp-2 mt-1">{livre.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modale détail livre */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}>
          <div className="bg-white border-4 border-black rounded-[2rem] p-0 max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}>
            {/* Stripe */}
            <div className="h-2" style={{ background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#1B6B3A 8px,#1B6B3A 16px)' }} />

            <div className="grid sm:grid-cols-[1fr_1.5fr]">
              {/* Couverture */}
              <div className="relative min-h-[260px] bg-[#ede7da] border-r-2 border-black">
                <img src={selected.couverture_url} alt={selected.titre}
                  className="absolute inset-0 w-full h-full object-cover" />
                {selected.featured && (
                  <div className="absolute top-3 left-3 bg-[#c8940a] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg border border-black flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" /> Sélection
                  </div>
                )}
              </div>

              {/* Infos */}
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#e8520a] font-bold">{selected.genre}</span>
                  <h2 className="text-xl font-black font-display uppercase leading-tight text-[#0d0d0d]">{selected.titre}</h2>
                  <p className="text-sm font-body text-[#5C5C5C] italic">{selected.auteur_nom}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#f5f0e8] p-3 rounded-xl border border-black/[.06]">
                    <span className="text-[9px] font-mono uppercase text-[#5C5C5C] block">Éditeur</span>
                    <span className="font-bold text-[#0d0d0d]">{selected.editeur || '—'}</span>
                  </div>
                  <div className="bg-[#f5f0e8] p-3 rounded-xl border border-black/[.06]">
                    <span className="text-[9px] font-mono uppercase text-[#5C5C5C] block">Année</span>
                    <span className="font-bold text-[#0d0d0d]">{selected.annee}</span>
                  </div>
                </div>

                {selected.description && (
                  <p className="text-xs text-[#5c5c5c] font-body leading-relaxed border-t border-black/[.06] pt-3">
                    {selected.description}
                  </p>
                )}

                <div className="pt-3 border-t border-black/[.06] flex gap-3">
                  <button onClick={() => setSelected(null)}
                    className="flex-1 py-2.5 text-xs border-2 border-black rounded-xl font-bold uppercase tracking-wider hover:bg-[#f5f0e8] transition">
                    Fermer
                  </button>
                  <Link href={`/front/auteurs/${selected.auteur_id || ''}`}
                    className="flex-1 py-2.5 text-xs bg-[#0d0d0d] hover:bg-[#e8520a] text-white rounded-xl font-bold uppercase tracking-wider text-center transition">
                    Voir l&apos;auteur
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>  
      )}
    </div>
  );
}