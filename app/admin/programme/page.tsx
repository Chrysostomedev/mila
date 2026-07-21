"use client";

import { useEffect, useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import RightDrawer from '../../../components/admin/data/RightDrawer';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, Eye, EyeOff, CalendarDays } from 'lucide-react';

// ── Services Firebase ──────────────────────────────────────────────────────────
import {
  getAllActivites, createActivite, deleteActivite, togglePublication
} from '@/lib/services/programme';
import type { Activite, CreateActivite, TypeActivite } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';

const TYPES: { value: TypeActivite; label: string }[] = [
  { value: 'exposition',              label: 'Exposition'             },
  { value: 'rencontre_professionnelle',label: 'Rencontre pro'         },
  { value: 'panel',                   label: 'Panel / Table ronde'    },
  { value: 'cafe_litteraire',         label: 'Café littéraire'        },
  { value: 'distinction',             label: 'Distinction / Cérémonie'},
  { value: 'activite_touristique',    label: 'Activité touristique'   },
];

const TYPE_COLORS: Record<TypeActivite, string> = {
  exposition:               'bg-blue-100 text-blue-700',
  rencontre_professionnelle:'bg-purple-100 text-purple-700',
  panel:                    'bg-[#e8520a]/10 text-[#e8520a]',
  cafe_litteraire:          'bg-[#c8940a]/10 text-[#c8940a]',
  distinction:              'bg-[#1b6b3a]/10 text-[#1b6b3a]',
  activite_touristique:     'bg-teal-100 text-teal-700',
};

function fmtDate(ts: Timestamp) {
  return ts?.toDate?.()?.toLocaleString('fr-FR', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }) ?? '—';
}

export default function AdminProgrammePage() {
  const [activites,         setActivites]         = useState<Activite[]>([]);
  const [loading,           setLoading]           = useState(true);
  const [showAddForm,       setShowAddForm]       = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget,      setDeleteTarget]      = useState<string | null>(null);

  // Form
  const [titre,       setTitre]       = useState('');
  const [type,        setType]        = useState<TypeActivite>('panel');
  const [description, setDescription] = useState('');
  const [lieu,        setLieu]        = useState('');
  const [dateDebut,   setDateDebut]   = useState('');
  const [dateFin,     setDateFin]     = useState('');
  const [intervenants,setIntervenants]= useState(''); // CSV

  async function fetchActivites() {
    setLoading(true);
    try { setActivites(await getAllActivites()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { fetchActivites(); }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const noms = intervenants.split(',').map(s => s.trim()).filter(Boolean);
    const data: CreateActivite = {
      titre, type, description, lieu,
      date_debut: Timestamp.fromDate(new Date(dateDebut)),
      date_fin:   Timestamp.fromDate(new Date(dateFin)),
      intervenants_ids:  [],
      intervenants_noms: noms,
      publie: false,
    };
    await createActivite(data);
    await fetchActivites();
    setTitre(''); setType('panel'); setDescription(''); setLieu('');
    setDateDebut(''); setDateFin(''); setIntervenants('');
    setShowAddForm(false);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deleteActivite(deleteTarget);
    setDeleteTarget(null); setShowDeleteConfirm(false);
    fetchActivites();
  }

  async function handleToggle(id: string, publie: boolean) {
    await togglePublication(id, !publie);
    fetchActivites();
  }

  const columns = [
    {
      header: 'Activité', accessor: 'titre',
      cell: (row: Activite) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block max-w-xs truncate">{row.titre}</span>
          <span className="text-[10px] font-mono text-[#5C5C5C]">{row.lieu}</span>
        </div>
      ),
    },
    {
      header: 'Type', accessor: 'type',
      cell: (row: Activite) => (
        <span className={`text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full ${TYPE_COLORS[row.type]}`}>
          {TYPES.find(t => t.value === row.type)?.label ?? row.type}
        </span>
      ),
    },
    {
      header: 'Date début', accessor: 'date_debut',
      cell: (row: Activite) => (
        <span className="text-xs font-mono text-[#5C5C5C]">{fmtDate(row.date_debut)}</span>
      ),
    },
    {
      header: 'Intervenants', accessor: 'intervenants_noms',
      cell: (row: Activite) => (
        <span className="text-xs text-[#5C5C5C] line-clamp-2">{row.intervenants_noms.join(', ') || '—'}</span>
      ),
    },
    {
      header: 'Statut', accessor: 'publie',
      cell: (row: Activite) => (
        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
          row.publie ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-[#5C5C5C]'
        }`}>{row.publie ? '● Publié' : '○ Brouillon'}</span>
      ),
    },
    {
      header: 'Actions', accessor: 'id',
      cell: (row: Activite) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleToggle(row.id, row.publie)}
            className={`p-2 rounded-xl transition ${row.publie ? 'bg-amber-500/10 hover:bg-amber-500 hover:text-white text-amber-600' : 'bg-green-500/10 hover:bg-green-600 hover:text-white text-green-600'}`}
            title={row.publie ? 'Masquer' : 'Publier'}>
            {row.publie ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
            className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition">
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
            Gestion du Programme
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les activités, conférences, ateliers et cérémonies du festival.
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition self-start sm:self-auto shadow-md shadow-[#e8520a]/10">
          <PlusCircle className="w-4 h-4 shrink-0" /><span>Ajouter une activité</span>
        </button>
      </section>

      <RightDrawer isOpen={showAddForm} onClose={() => setShowAddForm(false)} title="Ajouter une activité au programme">
        <form onSubmit={handleAdd} className="space-y-5">
          <p className="text-xs text-[#5c5c5c] leading-relaxed">Créez une nouvelle activité. Elle sera en brouillon par défaut — publiez-la quand elle est prête.</p>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Titre *</label>
            <input required type="text" value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex: Table ronde — Écrire l'exil"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Type *</label>
              <select value={type} onChange={e => setType(e.target.value as TypeActivite)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition">
                {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Lieu *</label>
              <input required type="text" value={lieu} onChange={e => setLieu(e.target.value)} placeholder="Ex: Espace Agora du Livre"
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Date début *</label>
              <input required type="datetime-local" value={dateDebut} onChange={e => setDateDebut(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Date fin *</label>
              <input required type="datetime-local" value={dateFin} onChange={e => setDateFin(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Intervenants (séparés par virgule)</label>
            <input type="text" value={intervenants} onChange={e => setIntervenants(e.target.value)} placeholder="Ex: Bessora, Gauz, Charline Effah"
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] transition" />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] mb-1.5">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}
              placeholder="Description de l'activité..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20 transition" />
          </div>

          <div className="flex gap-3 justify-end border-t border-black/[.04] pt-4 mt-6">
            <button type="button" onClick={() => setShowAddForm(false)}
              className="px-5 py-3 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition">Annuler</button>
            <button type="submit"
              className="px-5 py-3 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-bold transition shadow-md">
              Ajouter l&apos;activité
            </button>
          </div>
        </form>
      </RightDrawer>

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Supprimer l'activité"
        message="Voulez-vous vraiment supprimer cette activité du programme ?"
        confirmLabel="Supprimer" />

      <DataTable columns={columns} data={activites} searchPlaceholder="Rechercher une activité..." searchKey="titre" />
    </div>
  );
}