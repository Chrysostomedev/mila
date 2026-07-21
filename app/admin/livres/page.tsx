"use client";

import { useEffect, useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, Star, StarOff, Image as ImageIcon, X } from 'lucide-react';

import { getAllLivres, createLivre, deleteLivre, toggleFeatured } from '@/lib/services/livres';
import { useImageUpload } from '@/lib/hooks/useImageUpload';
import type { Livre, CreateLivre as CreateLivreType } from '@/lib/types';

const GENRES = ['Roman', 'Nouvelles', 'Poésie', 'Roman Historique', 'Bande Dessinée', 'Essai', 'Théâtre', 'Conte'];

export default function AdminLivresPage() {
  const [books,             setBooks]             = useState<Livre[]>([]);
  const [loading,           setLoading]           = useState(true);
  const [showAddForm,       setShowAddForm]       = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget,      setDeleteTarget]      = useState<string | null>(null);

  // Form
  const [titre,       setTitre]       = useState('');
  const [auteurNom,   setAuteurNom]   = useState('');
  const [editeur,     setEditeur]     = useState('');
  const [annee,       setAnnee]       = useState(2025);
  const [genre,       setGenre]       = useState('Roman');
  const [description, setDescription] = useState('');
  const [featured,    setFeatured]    = useState(false);
  const [coverFile,   setCoverFile]   = useState<File | null>(null);

  const { upload, uploading } = useImageUpload("cloudinary");

  async function fetchBooks() {
    setLoading(true);
    try { setBooks(await getAllLivres()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { fetchBooks(); }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    let couverture_url = `/images/book-${Math.ceil(Math.random() * 4)}.svg`;
    if (coverFile) {
      try {
        couverture_url = await upload(coverFile, "livres");
      } catch (err) {
        alert("Erreur lors de l'upload de la couverture.");
        return;
      }
    }
    const data: CreateLivreType = {
      titre, auteur_id: '', auteur_nom: auteurNom,
      editeur, annee, genre, description,
      couverture_url,
      featured,
    };
    await createLivre(data);
    await fetchBooks();
    setTitre(''); setAuteurNom(''); setEditeur(''); setAnnee(2025);
    setGenre('Roman'); setDescription(''); setFeatured(false);
    setCoverFile(null);
    setShowAddForm(false);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deleteLivre(deleteTarget);
    setDeleteTarget(null); setShowDeleteConfirm(false);
    fetchBooks();
  }

  async function handleToggleFeatured(id: string, current: boolean) {
    await toggleFeatured(id, !current);
    fetchBooks();
  }

  const columns = [
    {
      header: 'Couverture', accessor: 'couverture_url',
      cell: (row: Livre) => (
        <div className="w-10 h-14 rounded-lg bg-gray-100 overflow-hidden shadow-sm border border-black/[.08]">
          <img src={row.couverture_url} alt={row.titre} className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      header: 'Titre & Genre', accessor: 'titre',
      cell: (row: Livre) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block">{row.titre}</span>
          <span className="text-xs text-[#5c5c5c] block font-display uppercase tracking-wider">{row.genre}</span>
        </div>
      ),
    },
    {
      header: 'Auteur', accessor: 'auteur_nom',
      cell: (row: Livre) => <span className="text-xs text-[#0d0d0d]">{row.auteur_nom}</span>,
    },
    {
      header: 'Éditeur / Année', accessor: 'editeur',
      cell: (row: Livre) => (
        <div>
          <span className="text-xs text-[#0d0d0d] block">{row.editeur}</span>
          <span className="text-[10px] font-mono text-[#5C5C5C]">{row.annee}</span>
        </div>
      ),
    },
    {
      header: 'Featured', accessor: 'featured',
      cell: (row: Livre) => (
        <button onClick={() => handleToggleFeatured(row.id, row.featured)}
          className={`p-2 rounded-xl transition duration-150 ${
            row.featured
              ? 'bg-[#c8940a]/10 hover:bg-[#c8940a] hover:text-white text-[#c8940a]'
              : 'bg-gray-100 hover:bg-[#c8940a]/20 text-[#5C5C5C]'
          }`} title={row.featured ? 'Retirer de la homepage' : 'Mettre en avant'}>
          {row.featured ? <Star className="w-3.5 h-3.5 fill-current" /> : <StarOff className="w-3.5 h-3.5" />}
        </button>
      ),
    },
    {
      header: 'Action', accessor: 'id',
      cell: (row: Livre) => (
        <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Retirer du catalogue">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Catalogue de Livres Exposés
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez la liste des livres d&apos;auteurs invités présentés au salon littéraire.
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10">
          <PlusCircle className="w-4 h-4 shrink-0" /><span>Exposer un livre</span>
        </button>
      </section>

      <RightDrawer isOpen={showAddForm} onClose={() => setShowAddForm(false)} title="Exposer un livre">
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Ajoutez un ouvrage d&apos;un auteur invité pour qu&apos;il figure dans la bibliothèque du site.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Titre de l&apos;ouvrage *</label>
            <input required type="text" value={titre} onChange={e => setTitre(e.target.value)} placeholder="Titre de l'ouvrage"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          {/* UPLOAD IMAGE COUVERTURE */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Couverture (optionnelle)</label>
            {!coverFile ? (
              <label className="border-2 border-dashed border-[#E8520A]/30 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-[#E8520A]/5 transition">
                <ImageIcon className="w-8 h-8 text-[#E8520A]/50 mb-2" />
                <span className="text-xs font-semibold text-[#0d0d0d]">Cliquez pour ajouter une image</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                  if (e.target.files?.[0]) setCoverFile(e.target.files[0]);
                }} />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border-2 border-black/[.08]">
                <img src={URL.createObjectURL(coverFile)} alt="Couverture" className="w-full h-40 object-cover" />
                <button type="button" onClick={() => setCoverFile(null)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Nom de l&apos;auteur *</label>
            <input required type="text" value={auteurNom} onChange={e => setAuteurNom(e.target.value)} placeholder="Nom de l'auteur"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Éditeur</label>
              <input type="text" value={editeur} onChange={e => setEditeur(e.target.value)} placeholder="Ex: NEI-CEDA"
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Année</label>
              <input type="number" value={annee} onChange={e => setAnnee(Number(e.target.value))}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition font-mono" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Genre / Catégorie</label>
            <select value={genre} onChange={e => setGenre(e.target.value)}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition">
              {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Résumé</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4}
              placeholder="Résumé de l'œuvre..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#c8940a]/5 rounded-xl border border-[#c8940a]/20">
            <input type="checkbox" id="featured" checked={featured} onChange={e => setFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#c8940a]" />
            <label htmlFor="featured" className="text-xs font-semibold text-[#0d0d0d] cursor-pointer flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#c8940a]" />
              Mettre en avant sur la homepage (BooksShowcase)
            </label>
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button type="button" onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition">Annuler</button>
            <button type="submit" disabled={uploading}
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              {uploading && <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {uploading ? 'Enregistrement...' : 'Exposer le livre'}
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Supprimer le livre"
        message="Voulez-vous vraiment supprimer ce livre du catalogue d'exposition ?"
        confirmLabel="Supprimer" />

      <DataTable columns={columns} data={books} searchPlaceholder="Rechercher un livre..." searchKey="titre" />
    </div>
  );
}