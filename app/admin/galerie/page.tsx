"use client";

import { useEffect, useState, useRef } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, UploadCloud, X, Eye, EyeOff } from 'lucide-react';

// ── Services Firebase ──────────────────────────────────────────────────────────
import { getAllPhotos, createPhoto, deletePhoto, togglePhotoPublication } from '@/lib/services/galerie';
import { useStorage } from '@/lib/hooks/useStorage';
import type { PhotoGalerie, CreatePhotoGalerie, CategoriePhoto } from '@/lib/types';

const CATEGORIES: CategoriePhoto[] = ['conference', 'exposition', 'distinction', 'ambiance', 'touristique'];
const EDITIONS = ['MILA #9', 'MILA #8', 'MILA #7', 'MILA #6'];

export default function AdminGaleriePage() {
  const [gallery,            setGallery]            = useState<PhotoGalerie[]>([]);
  const [loading,            setLoading]            = useState(true);
  const [showAddForm,        setShowAddForm]        = useState(false);
  const [showDeleteConfirm,  setShowDeleteConfirm]  = useState(false);
  const [deleteTarget,       setDeleteTarget]       = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [legende,          setLegende]          = useState('');
  const [edition,          setEdition]          = useState('MILA #9');
  const [categorie,        setCategorie]        = useState<CategoriePhoto>('ambiance');
  const [dragActive,       setDragActive]       = useState(false);
  const [fileError,        setFileError]        = useState('');
  const [previewFile,      setPreviewFile]      = useState<File | null>(null);
  const [previewBase64,    setPreviewBase64]    = useState('');

  const { upload, progress, uploading } = useStorage();

  // ── Charger depuis Firestore ───────────────────────────────────────────────
  async function fetchGallery() {
    setLoading(true);
    try {
      const data = await getAllPhotos();
      setGallery(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { fetchGallery(); }, []);

  // ── Gestion fichier ────────────────────────────────────────────────────────
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) { setFileError('Le fichier doit être une image.'); return; }
    if (file.size > 5 * 1024 * 1024)    { setFileError("L'image est trop volumineuse (max 5 Mo)."); return; }
    setFileError('');
    setPreviewFile(file);
    const reader = new FileReader();
    reader.onload = e => { if (e.target?.result) setPreviewBase64(e.target.result as string); };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };

  // ── Ajouter une photo ──────────────────────────────────────────────────────
  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!previewFile) { setFileError('Veuillez sélectionner une photo.'); return; }

    try {
      const path = `galerie/${Date.now()}-${previewFile.name.replace(/\s+/g, '-')}`;
      const url  = await upload(previewFile, path);

      const newPhoto: CreatePhotoGalerie = {
        url, legende, edition, categorie,
        ordre: gallery.length + 1,
        publie: false,
      };
      await createPhoto(newPhoto);
      await fetchGallery();

      // Reset
      setLegende(''); setEdition('MILA #9'); setCategorie('ambiance');
      setPreviewFile(null); setPreviewBase64(''); setFileError('');
      setShowAddForm(false);
    } catch (err: any) { setFileError(err.message); }
  }

  // ── Supprimer ──────────────────────────────────────────────────────────────
  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deletePhoto(deleteTarget);
    setDeleteTarget(null);
    setShowDeleteConfirm(false);
    fetchGallery();
  }

  // ── Toggle publication ─────────────────────────────────────────────────────
  async function handleToggle(id: string, publie: boolean) {
    await togglePhotoPublication(id, !publie);
    fetchGallery();
  }

  const columns = [
    {
      header: 'Photo', accessor: 'url',
      cell: (row: PhotoGalerie) => (
        <div className="w-16 h-12 rounded-lg bg-[#ede7da] overflow-hidden shadow-sm border border-black/[.08]">
          <img src={row.url} alt={row.legende} className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      header: 'Légende & Édition', accessor: 'legende',
      cell: (row: PhotoGalerie) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block max-w-xs truncate">{row.legende}</span>
          <span className="text-[10px] font-mono text-[#5C5C5C]">{row.edition} · {row.categorie}</span>
        </div>
      ),
    },
    {
      header: 'Statut', accessor: 'publie',
      cell: (row: PhotoGalerie) => (
        <span className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
          row.publie ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-[#5C5C5C]'
        }`}>
          {row.publie ? '● Publié' : '○ Masqué'}
        </span>
      ),
    },
    {
      header: 'Actions', accessor: 'id',
      cell: (row: PhotoGalerie) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleToggle(row.id, row.publie)}
            className={`p-2 rounded-xl transition duration-150 ${
              row.publie
                ? 'bg-amber-500/10 hover:bg-amber-500 hover:text-white text-amber-600'
                : 'bg-green-500/10 hover:bg-green-600 hover:text-white text-green-600'
            }`}
            title={row.publie ? 'Masquer' : 'Publier'}>
            {row.publie ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
            className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
            title="Supprimer">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion de la Galerie Rétrospective
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les photos exposées retraçant les éditions précédentes du festival.
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10">
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Ajouter une photo</span>
        </button>
      </section>

      <RightDrawer isOpen={showAddForm} onClose={() => setShowAddForm(false)} title="Ajouter un cliché à la galerie">
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Remplissez les détails et déposez l&apos;image pour l&apos;ajouter à la rétrospective visible sur le site public.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Légende *</label>
            <input required type="text" value={legende} onChange={e => setLegende(e.target.value)}
              placeholder="Ex: Séance de signatures animée..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Édition *</label>
              <select value={edition} onChange={e => setEdition(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition font-display uppercase tracking-wider">
                {EDITIONS.map(ed => <option key={ed} value={ed}>{ed}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Catégorie *</label>
              <select value={categorie} onChange={e => setCategorie(e.target.value as CategoriePhoto)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition font-display uppercase tracking-wider">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Zone upload */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Photo *</label>
            <input type="file" ref={fileInputRef} onChange={e => e.target.files?.[0] && processFile(e.target.files[0])} accept="image/*" className="hidden" />
            <div onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[160px] ${
                dragActive ? 'border-[#e8520a] bg-[#e8520a]/5' : previewBase64 ? 'border-green-500/40 bg-green-50/10' : 'border-black/[.08] hover:border-black/20 bg-[#f5f0e8]/30'
              }`}>
              {previewBase64 ? (
                <div className="relative w-full h-32 rounded-lg overflow-hidden group border border-black/[.08]">
                  <img src={previewBase64} alt="Aperçu" className="w-full h-full object-cover" />
                  <button type="button" onClick={e => { e.stopPropagation(); setPreviewBase64(''); setPreviewFile(null); }}
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full transition shadow-md">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3 flex flex-col items-center">
                  <div className="p-3 bg-[#e8520a]/10 text-[#e8520a] rounded-full"><UploadCloud className="w-7 h-7" /></div>
                  <div>
                    <p className="text-xs font-semibold text-[#0d0d0d]">Choisissez ou glissez un fichier</p>
                    <p className="text-[10px] text-[#5c5c5c] mt-1 font-body">PNG, JPG, WebP — 5 Mo maximum</p>
                  </div>
                </div>
              )}
            </div>
            {fileError && <p className="text-[10px] text-red-500 font-body mt-1.5">{fileError}</p>}
            {uploading && (
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#e8520a] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
                <p className="text-[10px] font-mono text-[#5C5C5C]">Upload en cours… {progress}%</p>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button type="button" onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition">Annuler</button>
            <button type="submit" disabled={uploading}
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md disabled:opacity-50">
              {uploading ? `Upload… ${progress}%` : 'Ajouter à la galerie'}
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Supprimer la photo"
        message="Voulez-vous vraiment supprimer cette photo de la galerie ?"
        confirmLabel="Supprimer" />

      <DataTable columns={columns} data={gallery} searchPlaceholder="Rechercher une photo..." searchKey="legende" />
    </div>
  );
}