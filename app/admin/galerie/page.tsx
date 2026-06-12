"use client";

import { useEffect, useState, useRef } from 'react';
import { mockGalerie, GalerieItem } from '../../../lib/data/mockData';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, Image as ImageIcon, UploadCloud, X } from 'lucide-react';

const STORAGE_GALERIE_KEY = 'mila_admin_galerie';

export default function AdminGaleriePage() {
  const [gallery, setGallery] = useState<GalerieItem[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('MILA 2025');
  const [uploadedImageBase64, setUploadedImageBase64] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState('');

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_GALERIE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_GALERIE_KEY, JSON.stringify(mockGalerie));
        setGallery(mockGalerie);
      } else {
        setGallery(JSON.parse(stored));
      }
    }
  }, []);

  // Handle file reading
  const processFile = (file: File) => {
    if (!file) return;

    // Check if file is image
    if (!file.type.startsWith('image/')) {
      setFileError('Le fichier doit être une image (PNG, JPG, SVG, WEBP...).');
      return;
    }

    // Check size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setFileError('L\'image est trop volumineuse (limite de 5 Mo).');
      return;
    }

    setFileError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setUploadedImageBase64(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Drag & Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !uploadedImageBase64) {
      if (!uploadedImageBase64) {
        setFileError('Veuillez sélectionner ou glisser une photo.');
      }
      return;
    }

    const newItem: GalerieItem = {
      id: `gal-${Date.now()}`,
      title,
      year,
      image: uploadedImageBase64,
    };

    const updated = [...gallery, newItem];
    setGallery(updated);
    localStorage.setItem(STORAGE_GALERIE_KEY, JSON.stringify(updated));

    // Reset Form & Close Drawer
    setTitle('');
    setYear('MILA 2025');
    setUploadedImageBase64('');
    setFileError('');
    setShowAddForm(false);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = gallery.filter((item) => item.id !== deleteTarget);
      setGallery(updated);
      localStorage.setItem(STORAGE_GALERIE_KEY, JSON.stringify(updated));
    }
    setDeleteTarget(null);
  }

  const columns = [
    {
      header: 'Photo',
      accessor: 'image',
      cell: (row: GalerieItem) => (
        <div className="w-16 h-12 rounded-lg bg-[#ede7da] overflow-hidden shadow-sm border border-black/[.08] relative">
          <img src={row.image} alt={row.title} className="w-full h-full object-cover" />
        </div>
      ),
    },
    {
      header: 'Titre & Légende',
      accessor: 'title',
      cell: (row: GalerieItem) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block max-w-xs sm:max-w-md leading-snug truncate">{row.title}</span>
        </div>
      ),
    },
    {
      header: 'Édition',
      accessor: 'year',
      cell: (row: GalerieItem) => (
        <span className="badge-honneur badge-orange text-[9px] uppercase">
          {row.year}
        </span>
      ),
    },
    {
      header: 'Action',
      accessor: 'id',
      cell: (row: GalerieItem) => (
        <button
          onClick={() => handleDeleteClick(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Supprimer la photo"
        >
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
            Gestion de la Galerie Rétrospective
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les photos exposées retraçant les éditions précédentes du festival.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Ajouter une photo</span>
        </button>
      </section>

      {/* Slide-over Right Drawer Form */}
      <RightDrawer
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Ajouter un cliché à la galerie"
      >
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Remplissez les détails et déposez l'image pour l'ajouter à la rétrospective visible sur le site public.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Titre / Légende *</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Séance de signatures animée..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Édition / Année *</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-display uppercase tracking-wider"
            >
              <option value="MILA 2025">MILA 2025</option>
              <option value="MILA 2024">MILA 2024</option>
              <option value="MILA 2023">MILA 2023</option>
              <option value="MILA 2022">MILA 2022</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Pièce jointe / Photo *</label>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[180px] ${
                dragActive
                  ? 'border-[#e8520a] bg-[#e8520a]/5 scale-[0.99]'
                  : uploadedImageBase64
                  ? 'border-green-500/40 bg-green-50/10'
                  : 'border-black/[.08] hover:border-black/20 bg-[#f5f0e8]/30'
              }`}
            >
              {uploadedImageBase64 ? (
                <div className="relative w-full h-36 rounded-lg overflow-hidden group border border-black/[.08]">
                  <img src={uploadedImageBase64} alt="Pre-upload" className="w-full h-full object-cover" />
                  
                  {/* Remove overlay */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUploadedImageBase64('');
                    }}
                    className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full transition shadow-md"
                    title="Supprimer la photo sélectionnée"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3 flex flex-col items-center">
                  <div className="p-3 bg-[#e8520a]/10 text-[#e8520a] rounded-full">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0d0d0d]">
                      Choisissez un fichier ou glissez et déposez
                    </p>
                    <p className="text-[10px] text-[#5c5c5c] mt-1 font-body">
                      PNG, JPG, SVG ou WebP — 5 Mo maximum
                    </p>
                  </div>
                </div>
              )}
            </div>
            {fileError && (
              <p className="text-[10px] text-red-500 font-body mt-1.5">{fileError}</p>
            )}
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md"
            >
              Ajouter à la galerie
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Supprimer la photo"
        message="Voulez-vous vraiment supprimer cette photo de la galerie ?"
        confirmLabel="Supprimer"
      />

      <DataTable
        columns={columns}
        data={gallery}
        searchPlaceholder="Rechercher une photo..."
        searchKey="title"
      />
    </div>
  );
}
