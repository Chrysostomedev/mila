"use client";

import { useEffect, useState, useRef } from 'react';
import { mockPartenaires, Partenaire } from '../../../lib/data/mockData';
import DataTable from '../../../components/admin/data/DataTable';
import { PlusCircle, Trash2, Heart, Award, Upload, ImageIcon, X } from 'lucide-react';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

const STORAGE_PARTENAIRES_KEY = 'mila_admin_partenaires';

const partnerTiers = ['Platine', 'Or', 'Argent', 'Média'] as const;

const mockLogosList = [
  '/images/part-1.svg',
  '/images/part-2.svg',
  '/images/part-3.svg',
  '/images/part-4.svg',
];

export default function AdminPartenairesPage() {
  const [partenaires, setPartenaires] = useState<Partenaire[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [type, setType] = useState<Partenaire['type']>('Or');
  const [selectedLogo, setSelectedLogo] = useState('/images/part-3.svg');
  const [customLogo, setCustomLogo] = useState('');
  const [uploadedLogo, setUploadedLogo] = useState('');
  const [description, setDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Load from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_PARTENAIRES_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_PARTENAIRES_KEY, JSON.stringify(mockPartenaires));
        setPartenaires(mockPartenaires);
      } else {
        setPartenaires(JSON.parse(stored));
      }
    }
  }, []);

  function handleFileUpload(file: File) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setUploadedLogo(result);
      setCustomLogo('');
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !description) return;

    const finalLogo = uploadedLogo || customLogo.trim() || selectedLogo;

    const newPartner: Partenaire = {
      id: `part-${Date.now()}`,
      name,
      type,
      logo: finalLogo,
      description,
    };

    const updated = [...partenaires, newPartner];
    setPartenaires(updated);
    localStorage.setItem(STORAGE_PARTENAIRES_KEY, JSON.stringify(updated));

    // Reset Form
    setName('');
    setType('Or');
    setSelectedLogo('/images/part-3.svg');
    setCustomLogo('');
    setUploadedLogo('');
    setDescription('');
    setShowAddForm(false);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = partenaires.filter((p) => p.id !== deleteTarget);
      setPartenaires(updated);
      localStorage.setItem(STORAGE_PARTENAIRES_KEY, JSON.stringify(updated));
    }
    setDeleteTarget(null);
  }

  const columns = [
    {
      header: 'Logo',
      accessor: 'logo',
      cell: (row: Partenaire) => (
        <div className="w-16 h-10 rounded-lg bg-gray-100 overflow-hidden shadow-sm border border-black/[.08] p-1 flex items-center justify-center">
          <img src={row.logo} alt={row.name} className="max-h-full max-w-full object-contain" />
        </div>
      ),
    },
    {
      header: 'Nom & Catégorie',
      accessor: 'name',
      cell: (row: Partenaire) => {
        const tierColors = {
          Platine: 'bg-[#e8520a] text-white',
          Or: 'bg-[#c8940a] text-white',
          Argent: 'bg-[#5c5c5c] text-white',
          Média: 'bg-[#1b6b3a] text-white',
        };
        return (
          <div className="space-y-1">
            <span className="font-semibold text-[#0d0d0d] block">{row.name}</span>
            <span className={`inline-block text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md ${tierColors[row.type] || 'bg-gray-100 text-gray-800'}`}>
              {row.type}
            </span>
          </div>
        );
      },
    },
    {
      header: 'Description',
      accessor: 'description',
      cell: (row: Partenaire) => (
        <span className="text-xs text-[#5c5c5c] block max-w-md line-clamp-2 leading-relaxed">
          {row.description}
        </span>
      ),
    },
    {
      header: 'Action',
      accessor: 'id',
      cell: (row: Partenaire) => (
        <button
          onClick={() => handleDeleteClick(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150 cursor-pointer"
          title="Retirer le partenaire"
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
            Gestion des Partenaires &amp; Mécènes
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gerez la liste des entreprises, institutions et médias officiels qui soutiennent le MILA.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Ajouter un partenaire</span>
        </button>
      </section>

      {/* Slide-over Right Drawer Form */}
      <RightDrawer
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Ajouter un nouveau soutien"
      >
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">
            Définissez l&apos;institution ou l&apos;entreprise marraine pour l&apos;ajouter à la liste officielle.
          </p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Nom du partenaire *</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Institut Français..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Niveau / Type *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Partenaire['type'])}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition font-display uppercase tracking-wider text-sm"
            >
              {partnerTiers.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Description du soutien *</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Mécène principal accompagnant les résidences..."
              rows={3}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition"
            />
          </div>

          {/* Option 1: Predefined logos */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Option 1 — Logo prédéfini</label>
            <div className="grid grid-cols-4 gap-3 bg-[#f5f0e8]/30 p-2 rounded-xl border border-black/[.04]">
              {mockLogosList.map((logoUrl, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => {
                    setSelectedLogo(logoUrl);
                    setCustomLogo('');
                    setUploadedLogo('');
                  }}
                  className={`relative h-12 bg-white rounded-lg p-1 flex items-center justify-center border-2 transition cursor-pointer ${
                    selectedLogo === logoUrl && !customLogo && !uploadedLogo
                      ? 'border-[#e8520a] scale-105 shadow-sm'
                      : 'border-black/[.08] hover:border-black/30'
                  }`}
                >
                  <img src={logoUrl} alt={`Pre-logo ${idx}`} className="max-h-full max-w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Option 2: File upload with drag-and-drop */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Option 2 — Importer un logo</label>
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-[#e8520a] bg-[#e8520a]/5'
                  : 'border-black/[.12] hover:border-[#e8520a]/50 bg-[#f5f0e8]/20'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
              />
              {uploadedLogo ? (
                <div className="space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-xl bg-white border border-black/[.08] p-2 flex items-center justify-center shadow-sm">
                    <img src={uploadedLogo} alt="Uploaded" className="max-h-full max-w-full object-contain" />
                  </div>
                  <p className="text-[10px] font-mono text-[#1B6B3A]">✓ Logo importé avec succès</p>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setUploadedLogo(''); }}
                    className="text-[10px] text-red-500 hover:text-red-700 underline"
                  >
                    Supprimer
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-8 h-8 text-[#5c5c5c]/50 mx-auto" />
                  <p className="text-xs text-[#5c5c5c] font-body">
                    Glissez-déposez une image ici, ou <span className="text-[#e8520a] font-semibold">cliquez pour parcourir</span>
                  </p>
                  <p className="text-[9px] text-[#5c5c5c]/60 font-mono">PNG, JPG, SVG, WEBP</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md cursor-pointer"
            >
              Ajouter le partenaire
            </button>
          </div>
        </form>
      </RightDrawer>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Retirer ce partenaire"
        message="Voulez-vous retirer ce partenaire de la liste officielle ? Cette action est irréversible."
        confirmLabel="Retirer"
      />

      <DataTable
        columns={columns}
        data={partenaires}
        searchPlaceholder="Rechercher un partenaire..."
        searchKey="name"
      />
    </div>
  );
}
