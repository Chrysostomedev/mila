"use client";

import { useEffect, useState, useRef } from 'react';
import { getAuteurHonneur, saveAuteurHonneur, AuteurHonneur } from '../../../lib/data/mockData';
import { Star, UploadCloud, Save, X } from 'lucide-react';

export default function AdminAuteurHonneurPage() {
  const [data, setData] = useState<AuteurHonneur | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [quote, setQuote] = useState('');
  const [photo, setPhoto] = useState('');
  const [edition, setEdition] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    const loaded = getAuteurHonneur();
    setData(loaded);
    setName(loaded.name);
    setSlug(loaded.slug);
    setTitle(loaded.title);
    setBio(loaded.bio);
    setQuote(loaded.quote);
    setPhoto(loaded.photo);
    setEdition(loaded.edition);
    setCountry(loaded.country);
  }, []);

  useEffect(() => {
    // Auto-generate slug from name
    if (name) {
      setSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  }, [name]);

  const processFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFileError('Le fichier doit être une image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('L\'image est trop volumineuse (max 5 Mo).');
      return;
    }
    setFileError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setPhoto(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) processFile(e.target.files[0]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
  };

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const updated: AuteurHonneur = {
      name, slug, title, bio, quote, photo, edition, country
    };
    saveAuteurHonneur(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  }

  if (!data) return null;

  return (
    <div className="space-y-6 max-w-5xl">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Auteur à l'Honneur
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez la personnalité littéraire mise en avant pour cette édition du MILA.
          </p>
        </div>
      </section>

      {saveSuccess && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl font-body">
          L'auteur à l'honneur a été mis à jour avec succès sur le site.
        </div>
      )}

      <div className="grid md:grid-cols-[1.5fr_1fr] gap-6">
        <form onSubmit={handleSave} className="bg-white p-6 rounded-[2rem] border border-black/[.06] shadow-sm space-y-5">
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d] border-b border-black/[.04] pb-2 flex items-center gap-2">
            <Star className="w-4 h-4 text-[#C8940A]" />
            <span>Informations Principales</span>
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Nom complet *</label>
              <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition" />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Titre (ex: Écrivaine à l'honneur)</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Édition MILA</label>
              <input type="text" value={edition} onChange={(e) => setEdition(e.target.value)} className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition" />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Pays d'origine</label>
              <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Citation marquante</label>
            <input type="text" value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="Ex: #On va faire ça zoo!!!" className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition font-medium italic" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1">Biographie *</label>
            <textarea required value={bio} onChange={(e) => setBio(e.target.value)} rows={5} className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition leading-relaxed" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Photo Officielle *</label>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
            <div
              onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[120px] ${
                dragActive ? 'border-[#C8940A] bg-[#C8940A]/5' : photo ? 'border-green-500/40 bg-green-50/10' : 'border-black/[.08] hover:border-black/20 bg-[#f5f0e8]/30'
              }`}
            >
              {photo ? (
                <div className="relative w-24 h-24 rounded-full overflow-hidden group border-2 border-white shadow-md mx-auto">
                  <img src={photo} alt="Auteur" className="w-full h-full object-cover" />
                  <button type="button" onClick={(e) => { e.stopPropagation(); setPhoto(''); }} className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center text-white transition">
                    <X className="w-6 h-6" />
                  </button>
                </div>
              ) : (
                <div className="space-y-2 flex flex-col items-center">
                  <div className="p-2 bg-[#C8940A]/10 text-[#C8940A] rounded-full"><UploadCloud className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs font-semibold text-[#0d0d0d]">Uploader une photo HD</p>
                    <p className="text-[10px] text-[#5c5c5c] mt-0.5 font-body">PNG, JPG (Max 5 Mo)</p>
                  </div>
                </div>
              )}
            </div>
            {fileError && <p className="text-[10px] text-red-500 font-body mt-1.5">{fileError}</p>}
          </div>

          <div className="flex justify-end pt-4 border-t border-black/[.04]">
            <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 text-xs rounded-xl bg-[#C8940A] hover:bg-[#a87a08] text-white font-bold transition shadow-md">
              <Save className="w-4 h-4" />
              Sauvegarder l'auteur
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c]">Aperçu </h4>
          <div className="bg-white border-2 border-black rounded-[2rem] overflow-hidden shadow-[8px_8px_0px_0px_#0d0d0d]">
            <div className="aspect-square bg-[#f5f0e8] relative">
              {photo ? (
                <img src={photo} alt={name} className="w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-black/20">
                  <Star className="w-16 h-16" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block px-3 py-1 bg-[#E8520A] text-white text-[10px] font-bold uppercase tracking-wider rounded-full mb-3">
                  {title || 'Titre'}
                </span>
                <h3 className="font-display font-black text-3xl leading-none uppercase mb-2">
                  {name || 'Nom de l\'auteur'}
                </h3>
                {quote && <p className="text-sm font-medium italic text-white/90">« {quote} »</p>}
              </div>
            </div>
            <div className="p-6 bg-white space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5c5c5c] uppercase">
                <span className="px-2 py-1 bg-[#f5f0e8] rounded-md">{edition || 'Édition'}</span>
                <span>•</span>
                <span>{country || 'Pays'}</span>
              </div>
              <p className="text-sm text-[#0d0d0d] font-body line-clamp-4 leading-relaxed">
                {bio || 'Biographie de l\'auteur...'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
