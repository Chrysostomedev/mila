"use client";

import { useEffect, useState, useRef } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, Upload, Eye, EyeOff } from 'lucide-react';

// ── Services Firebase ──────────────────────────────────────────────────────────
import {
  getAllPartenaires, createPartenaire, deletePartenaire, togglePartenaire
} from '@/lib/services/partenaires';
import { useStorage } from '@/lib/hooks/useStorage';
import type { Partenaire, CreatePartenaire as CreatePartenaireType } from '@/lib/types';

type Categorie = Partenaire['categorie'];
const CATEGORIES: { value: Categorie; label: string }[] = [
  { value: 'principal',      label: 'Principal'      },
  { value: 'institutionnel', label: 'Institutionnel' },
  { value: 'media',          label: 'Média'           },
  { value: 'soutien',        label: 'Soutien'        },
];

const CAT_COLORS: Record<Categorie, string> = {
  principal:      'bg-[#e8520a] text-white',
  institutionnel: 'bg-[#c8940a] text-white',
  media:          'bg-[#1b6b3a] text-white',
  soutien:        'bg-[#5c5c5c] text-white',
};

const mockLogosList = ['/images/part-1.svg','/images/part-2.svg','/images/part-3.svg','/images/part-4.svg'];

export default function AdminPartenairesPage() {
  const [partenaires,       setPartenaires]       = useState<Partenaire[]>([]);
  const [loading,           setLoading]           = useState(true);
  const [showAddForm,       setShowAddForm]       = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget,      setDeleteTarget]      = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form
  const [nom,          setNom]          = useState('');
  const [siteUrl,      setSiteUrl]      = useState('');
  const [categorie,    setCategorie]    = useState<Categorie>('soutien');
  const [description,  setDescription]  = useState('');
  const [selectedLogo, setSelectedLogo] = useState(mockLogosList[0]);
  const [uploadedLogo, setUploadedLogo] = useState('');
  const [isDragging,   setIsDragging]   = useState(false);

  const { upload, uploading } = useStorage();

  async function fetchPartenaires() {
    setLoading(true);
    try { setPartenaires(await getAllPartenaires()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { fetchPartenaires(); }, []);

  function handleFileUpload(file: File) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = e => { if (e.target?.result) { setUploadedLogo(e.target.result as string); } };
    reader.readAsDataURL(file);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    let logoUrl = uploadedLogo || selectedLogo;

    // Si c'est un vrai fichier uploadé vers Storage
    if (uploadedLogo && uploadedLogo.startsWith('data:')) {
      // Pour l'instant on garde le base64 comme URL — en prod, uploader vers Storage
      logoUrl = uploadedLogo;
    }

    const data: CreatePartenaireType = {
      nom, logo_url: logoUrl, site_url: siteUrl || '#',
      categorie, ordre: partenaires.length + 1, actif: true,
    };
    await createPartenaire(data);
    await fetchPartenaires();
    setNom(''); setSiteUrl(''); setCategorie('soutien'); setDescription('');
    setSelectedLogo(mockLogosList[0]); setUploadedLogo('');
    setShowAddForm(false);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deletePartenaire(deleteTarget);
    setDeleteTarget(null); setShowDeleteConfirm(false);
    fetchPartenaires();
  }

  async function handleToggle(id: string, actif: boolean) {
    await togglePartenaire(id, !actif);
    fetchPartenaires();
  }

  const columns = [
    {
      header: 'Logo', accessor: 'logo_url',
      cell: (row: Partenaire) => (
        <div className="w-16 h-10 rounded-lg bg-gray-100 overflow-hidden shadow-sm border border-black/[.08] p-1 flex items-center justify-center">
          <img src={row.logo_url} alt={row.nom} className="max-h-full max-w-full object-contain" />
        </div>
      ),
    },
    {
      header: 'Nom & Catégorie', accessor: 'nom',
      cell: (row: Partenaire) => (
        <div className="space-y-1">
          <span className="font-semibold text-[#0d0d0d] block">{row.nom}</span>
          <span className={`inline-block text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-md ${CAT_COLORS[row.categorie]}`}>
            {row.categorie}
          </span>
        </div>
      ),
    },
    {
      header: 'Statut', accessor: 'actif',
      cell: (row: Partenaire) => (
        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
          row.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-[#5C5C5C]'
        }`}>{row.actif ? '● Actif' : '○ Inactif'}</span>
      ),
    },
    {
      header: 'Actions', accessor: 'id',
      cell: (row: Partenaire) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleToggle(row.id, row.actif)}
            className={`p-2 rounded-xl transition ${row.actif ? 'bg-amber-500/10 hover:bg-amber-500 hover:text-white text-amber-600' : 'bg-green-500/10 hover:bg-green-600 hover:text-white text-green-600'}`}
            title={row.actif ? 'Désactiver' : 'Activer'}>
            {row.actif ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
            className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition cursor-pointer">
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
            Gestion des Partenaires &amp; Mécènes
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les entreprises, institutions et médias officiels qui soutiennent le MILA.
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10 cursor-pointer">
          <PlusCircle className="w-4 h-4 shrink-0" /><span>Ajouter un partenaire</span>
        </button>
      </section>

      <RightDrawer isOpen={showAddForm} onClose={() => setShowAddForm(false)} title="Ajouter un nouveau soutien">
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">Définissez l&apos;institution ou l&apos;entreprise marraine pour l&apos;ajouter à la liste officielle.</p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Nom du partenaire *</label>
            <input required type="text" value={nom} onChange={e => setNom(e.target.value)} placeholder="Ex: Institut Français..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Catégorie *</label>
              <select value={categorie} onChange={e => setCategorie(e.target.value as Categorie)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition font-display uppercase tracking-wider">
                {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Site web</label>
              <input type="url" value={siteUrl} onChange={e => setSiteUrl(e.target.value)} placeholder="https://..."
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
          </div>

          {/* Logo prédéfini */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Option 1 — Logo prédéfini</label>
            <div className="grid grid-cols-4 gap-3 bg-[#f5f0e8]/30 p-2 rounded-xl border border-black/[.04]">
              {mockLogosList.map((logoUrl, idx) => (
                <button type="button" key={idx} onClick={() => { setSelectedLogo(logoUrl); setUploadedLogo(''); }}
                  className={`relative h-12 bg-white rounded-lg p-1 flex items-center justify-center border-2 transition cursor-pointer ${
                    selectedLogo === logoUrl && !uploadedLogo ? 'border-[#e8520a] scale-105 shadow-sm' : 'border-black/[.08] hover:border-black/30'
                  }`}>
                  <img src={logoUrl} alt={`Logo ${idx}`} className="max-h-full max-w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Upload logo */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-2">Option 2 — Importer un logo</label>
            <div onDrop={e => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFileUpload(f); }}
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={e => { e.preventDefault(); setIsDragging(false); }}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                isDragging ? 'border-[#e8520a] bg-[#e8520a]/5' : 'border-black/[.12] hover:border-[#e8520a]/50 bg-[#f5f0e8]/20'
              }`}>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleFileUpload(f); }} />
              {uploadedLogo ? (
                <div className="space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-xl bg-white border border-black/[.08] p-2 flex items-center justify-center shadow-sm">
                    <img src={uploadedLogo} alt="Uploaded" className="max-h-full max-w-full object-contain" />
                  </div>
                  <p className="text-[10px] font-mono text-[#1B6B3A]">✓ Logo importé</p>
                  <button type="button" onClick={e => { e.stopPropagation(); setUploadedLogo(''); }}
                    className="text-[10px] text-red-500 hover:text-red-700 underline">Supprimer</button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-8 h-8 text-[#5c5c5c]/50 mx-auto" />
                  <p className="text-xs text-[#5c5c5c] font-body">
                    Glissez-déposez ou <span className="text-[#e8520a] font-semibold">parcourez</span>
                  </p>
                  <p className="text-[9px] text-[#5c5c5c]/60 font-mono">PNG, JPG, SVG, WEBP</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button type="button" onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition cursor-pointer">Annuler</button>
            <button type="submit"
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md cursor-pointer">
              Ajouter le partenaire
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Retirer ce partenaire"
        message="Voulez-vous retirer ce partenaire de la liste officielle ? Cette action est irréversible."
        confirmLabel="Retirer" />

      <DataTable columns={columns} data={partenaires} searchPlaceholder="Rechercher un partenaire..." searchKey="nom" />
    </div>
  );
}