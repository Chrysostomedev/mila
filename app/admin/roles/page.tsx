"use client";

import { useEffect, useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';
import { PlusCircle, Trash2, X, Shield, Lock, ShieldAlert, Image as ImageIcon } from 'lucide-react';

// ── Services Firebase ──────────────────────────────────────────────────────────
import { getAllRoles, createRole, deleteRole, updateStatutRole } from '@/lib/services/roles';
import { useImageUpload } from '@/lib/hooks/useImageUpload';
import { createAdminUserAction } from '@/lib/actions/users';
import type { Role, CreateRole as CreateRoleType, TypeRole, StatutRole } from '@/lib/types';

const TYPES: { value: TypeRole; label: string }[] = [
  { value: 'auteur_invite',            label: 'Auteur invité'           },
  { value: 'animateur',                label: 'Animateur'               },
  { value: 'membre_jury',              label: 'Membre du jury'          },
  { value: 'staff',                    label: 'Staff / Organisation'    },
  { value: 'intervenant_institutionnel',label: 'Intervenant institutionnel' },
  { value: 'benevole',                 label: 'Bénévole'               },
];

const TYPE_COLORS: Record<TypeRole, string> = {
  auteur_invite:             'bg-[#e8520a]/10 text-[#e8520a]',
  animateur:                 'bg-purple-100 text-purple-700',
  membre_jury:               'bg-[#c8940a]/10 text-[#c8940a]',
  staff:                     'bg-[#1b6b3a]/10 text-[#1b6b3a]',
  intervenant_institutionnel:'bg-blue-100 text-blue-700',
  benevole:                  'bg-gray-100 text-[#5c5c5c]',
};

const STATUT_COLORS: Record<StatutRole, string> = {
  confirme:   'bg-green-100 text-green-700',
  en_attente: 'bg-amber-100 text-amber-700',
  decline:    'bg-red-100 text-red-700',
  present:    'bg-blue-100 text-blue-700',
};

export default function AdminRolesPage() {
  const [roles,             setRoles]             = useState<Role[]>([]);
  const [loading,           setLoading]           = useState(true);
  const [showAddForm,       setShowAddForm]       = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget,      setDeleteTarget]      = useState<string | null>(null);

  // Form
  const [nom,           setNom]           = useState('');
  const [email,         setEmail]         = useState('');
  const [type,          setType]          = useState<TypeRole>('staff');
  const [statut,        setStatut]        = useState<StatutRole>('en_attente');
  const [accreditation, setAccreditation] = useState(false);
  const [notes,         setNotes]         = useState('');
  const [photoFile,     setPhotoFile]     = useState<File | null>(null);
  const [createLogin,   setCreateLogin]   = useState(false);

  const { upload, uploading } = useImageUpload("cloudinary");
  const [isCreatingUser, setIsCreatingUser] = useState(false);

  async function fetchRoles() {
    setLoading(true);
    try { setRoles(await getAllRoles()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { fetchRoles(); }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    let photo_url = undefined;
    if (photoFile) {
      try {
        photo_url = await upload(photoFile, "roles");
      } catch (err) {
        alert("Erreur lors de l'upload de la photo.");
        return;
      }
    }

    if (createLogin && email) {
      setIsCreatingUser(true);
      const result = await createAdminUserAction(email, nom, type);
      setIsCreatingUser(false);
      if (!result.success) {
        alert("Erreur lors de la création du compte de connexion: " + result.error);
        return; // on arrête là si on ne peut pas créer le compte
      }
    }

    const data: CreateRoleType = {
      personne_nom:   nom,
      personne_email: email || undefined,
      type, statut, accreditation,
      photo_url,
      activites_ids:  [],
      notes:          notes || undefined,
    };
    await createRole(data);
    await fetchRoles();
    setNom(''); setEmail(''); setType('staff'); setStatut('en_attente');
    setAccreditation(false); setNotes(''); setPhotoFile(null); setCreateLogin(false);
    setShowAddForm(false);
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    await deleteRole(deleteTarget);
    setDeleteTarget(null); setShowDeleteConfirm(false);
    fetchRoles();
  }

  async function handleStatutChange(id: string, newStatut: StatutRole) {
    await updateStatutRole(id, newStatut);
    fetchRoles();
  }

  const columns = [
    {
      header: 'Collaborateur', accessor: 'personne_nom',
      cell: (row: Role) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block">{row.personne_nom}</span>
          <span className="text-[11px] text-[#5c5c5c] block font-mono">{row.personne_email ?? '—'}</span>
        </div>
      ),
    },
    {
      header: 'Type', accessor: 'type',
      cell: (row: Role) => (
        <span className={`text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full ${TYPE_COLORS[row.type]}`}>
          {TYPES.find(t => t.value === row.type)?.label ?? row.type}
        </span>
      ),
    },
    {
      header: 'Statut', accessor: 'statut',
      cell: (row: Role) => (
        <select value={row.statut}
          onChange={e => handleStatutChange(row.id, e.target.value as StatutRole)}
          className={`text-[10px] font-mono uppercase font-bold px-2 py-1 rounded-full border-0 outline-none cursor-pointer ${STATUT_COLORS[row.statut]}`}>
          <option value="confirme">Confirmé</option>
          <option value="en_attente">En attente</option>
          <option value="decline">Décliné</option>
          <option value="present">Présent</option>
        </select>
      ),
    },
    {
      header: 'Accréditation', accessor: 'accreditation',
      cell: (row: Role) => (
        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
          row.accreditation ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-[#5C5C5C]'
        }`}>{row.accreditation ? '✓ Oui' : '✗ Non'}</span>
      ),
    },
    {
      header: 'Notes', accessor: 'notes',
      cell: (row: Role) => (
        <span className="text-xs text-[#5c5c5c] line-clamp-1 max-w-[160px]">{row.notes ?? '—'}</span>
      ),
    },
    {
      header: 'Action', accessor: 'id',
      cell: (row: Role) => (
        <button onClick={() => { setDeleteTarget(row.id); setShowDeleteConfirm(true); }}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150 cursor-pointer">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-4">
        <div>
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion des Rôles &amp; Accès
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Gérez les intervenants, auteurs invités, jury et staff accrédités.
          </p>
        </div>
        <button onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition cursor-pointer">
          <PlusCircle className="w-4 h-4 shrink-0" /><span>Ajouter un membre</span>
        </button>
      </section>

      {/* FORM MODAL */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setShowAddForm(false)} />
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-xl overflow-hidden z-10">
            <div className="h-[3px]" style={{ background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)' }} />
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#E8520A]">
                <Shield className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">Ajouter un collaborateur</h3>
              </div>
              <button onClick={() => setShowAddForm(false)}
                className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Nom complet *</label>
                  <input required type="text" value={nom} onChange={e => setNom(e.target.value)} placeholder="ex: Yao Kouadio"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ex: yao.k@mila.ci"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]" />
                </div>
              </div>

              {/* UPLOAD PHOTO (OPTIONNELLE) */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C] mb-1.5">Photo (optionnelle)</label>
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

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Type *</label>
                  <select value={type} onChange={e => setType(e.target.value as TypeRole)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-white outline-none focus:border-[#E8520A]">
                    {TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Statut *</label>
                  <select value={statut} onChange={e => setStatut(e.target.value as StatutRole)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-white outline-none focus:border-[#E8520A]">
                    <option value="en_attente">En attente</option>
                    <option value="confirme">Confirmé</option>
                    <option value="decline">Décliné</option>
                    <option value="present">Présent</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-3 p-3 bg-[#f5f0e8]/30 rounded-xl border border-black/[.04]">
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="accreditation" checked={accreditation} onChange={e => setAccreditation(e.target.checked)}
                    className="w-4 h-4 accent-[#e8520a]" />
                  <label htmlFor="accreditation" className="text-xs font-semibold text-[#0d0d0d] cursor-pointer">
                    Accréditation badge accordée
                  </label>
                </div>
                {email && (
                  <div className="flex items-center gap-3 border-t border-black/5 pt-3">
                    <input type="checkbox" id="createLogin" checked={createLogin} onChange={e => setCreateLogin(e.target.checked)}
                      className="w-4 h-4 accent-[#e8520a]" />
                    <label htmlFor="createLogin" className="text-xs font-semibold text-[#0d0d0d] cursor-pointer">
                      Créer un accès Back-office (mot de passe: Mila2026!)
                    </label>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Notes</label>
                <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="ex: Commissaire Général du MILA"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]" />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-black/5">
                <button type="button" onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] hover:bg-[#f5f0e8]/40 cursor-pointer">Annuler</button>
                <button type="submit" disabled={uploading || isCreatingUser}
                  className="px-4 py-2.5 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                  {(uploading || isCreatingUser) && <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {uploading ? 'Upload photo...' : isCreatingUser ? 'Création accès...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm} variant="danger"
        title="Retirer ce membre"
        message="Voulez-vous retirer ce membre de l'équipe d'organisation ?"
        confirmLabel="Retirer" />

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] items-start">
        <DataTable columns={columns} data={roles} searchPlaceholder="Rechercher par nom..." searchKey="personne_nom" />

        <div className="bg-white rounded-[2rem] p-8 border border-black/[.06] shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-black/[.06] pb-3 text-[#e8520a]">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Règles de sécurité</h3>
          </div>
          <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">
            Les types de rôles déterminent les sections accessibles et les niveaux d&apos;accréditation :
          </p>
          <ul className="space-y-3 text-xs font-body text-[#0d0d0d]">
            {[
              { color:'bg-[#e8520a]', label:'Auteur invité', desc:'Accès complet aux espaces de conférence et dédicaces.' },
              { color:'bg-[#c8940a]', label:'Membre du jury', desc:'Accès aux délibérations et cérémonies de remise.' },
              { color:'bg-[#1b6b3a]', label:'Staff / Organisation', desc:'Accès backstage et zones techniques.' },
              { color:'bg-gray-400',  label:'Bénévole', desc:'Accès limité aux zones daccueil public.' },
            ].map(item => (
              <li key={item.label} className="flex items-start gap-2">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 ${item.color}`} />
                <div><strong>{item.label} :</strong> {item.desc}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}