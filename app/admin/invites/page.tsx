"use client";

import { useEffect, useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, Star, StarOff, Image as ImageIcon, X } from 'lucide-react';

import { getAllAuteurs, createAuteur, deleteAuteur, updateAuteur } from '@/lib/services/auteurs';
import { useImageUpload } from '@/lib/hooks/useImageUpload';
import type { Auteur, CreateAuteur as CreateAuteurType } from '@/lib/types';

export default function AdminInvitesPage() {
  const [auteurs, setAuteurs] = useState<Auteur[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // Form states
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [paysId, setPaysId] = useState('');
  const [biographie, setBiographie] = useState('');
  const [genreLitteraire, setGenreLitteraire] = useState('');
  const [oeuvres, setOeuvres] = useState('');
  const [estAuteurHonneur, setEstAuteurHonneur] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const { upload, uploading } = useImageUpload("cloudinary");

  async function fetchAuteurs() {
    setLoading(true);
    try {
      setAuteurs(await getAllAuteurs());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchAuteurs(); }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    let photo_url = '';
    if (photoFile) {
      try {
        photo_url = await upload(photoFile, "auteurs");
      } catch (err) {
        alert("Erreur lors de l'upload de la photo.");
        return;
      }
    }

    const data: CreateAuteurType = {
      nom,
      prenom,
      slug: `${prenom.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${nom.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`.replace(/(^-|-$)+/g, ''),
      pays_id: paysId,
      biographie,
      photo_url,
      genre_litteraire: genreLitteraire.split(',').map(s => s.trim()).filter(Boolean),
      oeuvres: oeuvres.split(',').map(s => s.trim()).filter(Boolean),
      est_auteur_honneur: estAuteurHonneur,
    };

    await createAuteur(data);
    await fetchAuteurs();
    resetForm();
    setShowAddForm(false);
  }

  function resetForm() {
    setNom(''); setPrenom(''); setPaysId('');
    setBiographie(''); setGenreLitteraire(''); setOeuvres('');
    setEstAuteurHonneur(false); setPhotoFile(null);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deleteAuteur(deleteTarget);
    setDeleteTarget(null);
    setShowDeleteConfirm(false);
    fetchAuteurs();
  }

  async function handleToggleHonneur(id: string, current: boolean) {
    await updateAuteur(id, { est_auteur_honneur: !current });
    fetchAuteurs();
  }

  const columns = [
    {
      header: 'Photo', accessor: 'photo_url',
      cell: (row: Auteur) => (
        <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden shadow-sm border border-black/[.08] flex items-center justify-center shrink-0 text-[#E8520A] font-bold">
          {row.photo_url ? (
            <img src={row.photo_url} alt={row.nom} className="w-full h-full object-cover" />
          ) : row.nom[0]}
        </div>
      ),
    },
    {
      header: 'Nom Complet', accessor: 'nom',
      cell: (row: Auteur) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block uppercase tracking-wider font-display">{row.prenom} {row.nom}</span>
          <span className="text-[10px] text-[#5c5c5c] block font-mono">/{row.slug}</span>
        </div>
      ),
    },
    {
      header: 'Pays', accessor: 'pays_id',
      cell: (row: Auteur) => <span className="text-xs font-mono px-2 py-1 bg-white border border-black/10 rounded-md">{row.pays_id || '—'}</span>,
    },
    {
      header: 'Genres / Œuvres', accessor: 'genre_litteraire',
      cell: (row: Auteur) => (
        <div>
          <span className="text-xs text-[#0d0d0d] block font-medium">{row.genre_litteraire.join(', ') || '—'}</span>
          <span className="text-[10px] text-[#5C5C5C] block line-clamp-1">{row.oeuvres.join(', ')}</span>
        </div>
      ),
    },
    {
      header: 'Honneur', accessor: 'est_auteur_honneur',
      cell: (row: Auteur) => (
        <button onClick={() => handleToggleHonneur(row.id, row.est_auteur_honneur)}
          className={`p-2 rounded-xl transition duration-150 ${
            row.est_auteur_honneur
              ? 'bg-[#e8520a]/10 hover:bg-[#e8520a] hover:text-white text-[#e8520a]'
              : 'bg-gray-100 hover:bg-[#e8520a]/20 text-[#5C5C5C]'
          }`} title={row.est_auteur_honneur ? 'Retirer le statut' : 'Mettre à l\'honneur'}>
          {row.est_auteur_honneur ? <Star className="w-3.5 h-3.5 fill-current" /> : <StarOff className="w-3.5 h-3.5" />}
        </button>
      ),
    },
    {
      header: 'Action', accessor: 'id',
      cell: (row: Auteur) => (
        <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Supprimer">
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
            Gestion des Invités
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les auteurs invités qui s&apos;afficheront sur la page front-office /front/auteurs.
          </p>
        </div>
        <button onClick={() => { resetForm(); setShowAddForm(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10">
          <PlusCircle className="w-4 h-4 shrink-0" /><span>Ajouter un invité</span>
        </button>
      </section>

      <RightDrawer isOpen={showAddForm} onClose={() => setShowAddForm(false)} title="Ajouter un invité">
        <form onSubmit={handleAdd} className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Prénom *</label>
              <input required type="text" value={prenom} onChange={e => setPrenom(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Nom *</label>
              <input required type="text" value={nom} onChange={e => setNom(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Pays</label>
            <input type="text" value={paysId} onChange={e => setPaysId(e.target.value)} placeholder="Ex: Côte d'Ivoire"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Photo (optionnelle)</label>
            {!photoFile ? (
              <label className="border-2 border-dashed border-black/10 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-black/5 transition">
                <ImageIcon className="w-6 h-6 text-[#5C5C5C] mb-2" />
                <span className="text-[10px] font-semibold text-[#0d0d0d]">Cliquez pour ajouter une photo</span>
                <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                  if (e.target.files?.[0]) setPhotoFile(e.target.files[0]);
                }} />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-black/10 w-24 h-24">
                <img src={URL.createObjectURL(photoFile)} alt="Photo" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setPhotoFile(null)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition">
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Genres (séparés par virgule)</label>
            <input type="text" value={genreLitteraire} onChange={e => setGenreLitteraire(e.target.value)} placeholder="Ex: Roman, Poésie"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Œuvres principales (séparées par virgule)</label>
            <input type="text" value={oeuvres} onChange={e => setOeuvres(e.target.value)} placeholder="Titre 1, Titre 2"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Biographie</label>
            <textarea value={biographie} onChange={e => setBiographie(e.target.value)} rows={4}
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#e8520a]/5 rounded-xl border border-[#e8520a]/20">
            <input type="checkbox" id="honneur" checked={estAuteurHonneur} onChange={e => setEstAuteurHonneur(e.target.checked)}
              className="w-4 h-4 accent-[#e8520a]" />
            <label htmlFor="honneur" className="text-xs font-semibold text-[#0d0d0d] cursor-pointer flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#e8520a]" />
              Auteur à l&apos;honneur (Homepage)
            </label>
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button type="button" onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition">Annuler</button>
            <button type="submit" disabled={uploading}
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              {uploading && <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              {uploading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Supprimer l'invité"
        message="Voulez-vous vraiment supprimer cet auteur ?"
        confirmLabel="Supprimer" />

      <DataTable columns={columns} data={auteurs} searchPlaceholder="Rechercher un nom..." searchKey="nom" />
    </div>
  );
}
