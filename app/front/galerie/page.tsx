"use client";

import { useState, useEffect } from 'react';
import { ZoomIn, X, Calendar } from 'lucide-react';
import { getAllPhotos } from '@/lib/services/galerie';
import type { PhotoGalerie } from '@/lib/types';

export default function GaleriePage() {
  const [gallery,       setGallery]       = useState<PhotoGalerie[]>([]);
  const [loading,       setLoading]       = useState(true);
  const [filter,        setFilter]        = useState('Tous');
  const [selectedImage, setSelectedImage] = useState<PhotoGalerie | null>(null);

  useEffect(() => {
    getAllPhotos()
      .then(data => setGallery(data.filter(p => p.publie)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const editions     = ['Tous', ...Array.from(new Set(gallery.map(p => p.edition))).sort((a, b) => b.localeCompare(a))];
  const filteredItems = filter === 'Tous' ? gallery : gallery.filter(p => p.edition === filter);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="badge-honneur badge-orange text-xs">Rétrospective Visuelle</span>
        <h1 className="text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">Galerie des Éditions</h1>
        <p className="text-sm text-[#5c5c5c] font-body">
          Retour en images sur les moments forts des éditions précédentes du MILA.
        </p>
      </div>

      {/* Filtres éditions */}
      <div className="flex justify-center gap-4 border-b border-black/[.08] pb-6 flex-wrap">
        {editions.map(ed => (
          <button key={ed} onClick={() => setFilter(ed)}
            className={`px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider transition-all duration-200 border-2 border-black rounded-xl ${
              filter === ed
                ? 'bg-[#1b6b3a] text-white shadow-[3px_3px_0px_0px_#0d0d0d] -translate-x-0.5 -translate-y-0.5'
                : 'bg-white text-[#0d0d0d] hover:bg-neutral-50'
            }`}>
            {ed === 'Tous' ? 'Toutes les éditions' : ed}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="w-8 h-8 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item, idx) => {
            const rotations = ['rotate-1', '-rotate-1', 'rotate-2', '-rotate-2'];
            const rotation  = rotations[idx % rotations.length];
            return (
              <div key={item.id} onClick={() => setSelectedImage(item)}
                className={`bg-white border-2 border-black p-4 pb-8 rounded-xl shadow-[6px_6px_0px_0px_#0d0d0d] hover:shadow-[10px_10px_0px_0px_#0d0d0d] hover:-translate-y-1 transition-all duration-300 cursor-pointer ${rotation} hover:rotate-0`}>
                <div className="relative h-60 w-full bg-[#ede7da] border-2 border-black rounded-lg overflow-hidden group">
                  <img src={item.url} alt={item.legende}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <div className="p-3 bg-white rounded-full text-black"><ZoomIn className="w-5 h-5" /></div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#e8520a] uppercase font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.edition}</span>
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide line-clamp-2 text-[#0d0d0d]">
                    {item.legende}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}>
          <div className="bg-white border-4 border-black rounded-[2rem] p-6 max-w-3xl w-full shadow-2xl relative space-y-6"
            onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 bg-[#e8520a] hover:bg-black text-white p-2 rounded-full border-2 border-black transition">
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-[400px] w-full bg-[#ede7da] border-2 border-black rounded-xl overflow-hidden">
              <img src={selectedImage.url} alt={selectedImage.legende}
                className="absolute inset-0 w-full h-full object-contain p-4" />
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-black/[.08]">
              <div>
                <h2 className="text-xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
                  {selectedImage.legende}
                </h2>
                <p className="text-xs text-[#5c5c5c] font-body mt-1">
                  {selectedImage.categorie} — {selectedImage.edition}
                  {selectedImage.photographe && ` · Photo : ${selectedImage.photographe}`}
                </p>
              </div>
              <span className="badge-honneur badge-green text-xs shrink-0">{selectedImage.edition}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}