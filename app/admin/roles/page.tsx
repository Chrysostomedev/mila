"use client";

import { useEffect, useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import { UserCheck, ShieldAlert, PlusCircle, Trash2, X, Shield, Lock } from 'lucide-react';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  permissions: 'admin' | 'éditeur' | 'lecteur';
  email: string;
  password?: string;
}

const initialTeam: TeamMember[] = [
  { id: '1', name: 'Yao Kouadio', role: 'Président du Comité', department: 'Direction Générale', permissions: 'admin', email: 'yao.k@mila.ci', password: 'admin123' },
  { id: '2', name: 'Aïssa Diallo', role: 'Coordinatrice Programmation', department: 'Littérature & Conférences', permissions: 'éditeur', email: 'aissa.d@mila.ci' },
  { id: '3', name: 'Koffi Serge', role: 'Trésorier Principal', department: 'Finances & Billetterie', permissions: 'admin', email: 'serge.k@mila.ci', password: 'admin123' },
  { id: '4', name: 'Emeka Christian', role: 'Chargé de Relation Médias', department: 'Communication', permissions: 'lecteur', email: 'emeka.c@mila.ci' },
];

export default function AdminRolesPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [dept, setDept] = useState('');
  const [perm, setPerm] = useState<'admin' | 'éditeur' | 'lecteur'>('lecteur');
  const [password, setPassword] = useState('admin123');

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Load team from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_team');
      if (stored) {
        try {
          setTeam(JSON.parse(stored));
        } catch {
          setTeam(initialTeam);
          localStorage.setItem('mila_admin_team', JSON.stringify(initialTeam));
        }
      } else {
        setTeam(initialTeam);
        localStorage.setItem('mila_admin_team', JSON.stringify(initialTeam));
      }
    }
  }, []);

  // Save team to localStorage
  const saveTeam = (updatedTeam: TeamMember[]) => {
    setTeam(updatedTeam);
    localStorage.setItem('mila_admin_team', JSON.stringify(updatedTeam));
  };

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !role) return;

    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name,
      email,
      role,
      department: dept || 'Logistique',
      permissions: perm,
      password: perm === 'admin' ? password : undefined
    };

    const updated = [...team, newMember];
    saveTeam(updated);
    
    // Reset form
    setName('');
    setEmail('');
    setRole('');
    setDept('');
    setPerm('lecteur');
    setPassword('admin123');
    setShowAddForm(false);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = team.filter((m) => m.id !== deleteTarget);
      saveTeam(updated);
    }
    setDeleteTarget(null);
  }

  const columns = [
    {
      header: 'Collaborateur',
      accessor: 'name',
      cell: (row: TeamMember) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block">{row.name}</span>
          <span className="text-[11px] text-[#5c5c5c] block font-mono">{row.email}</span>
        </div>
      ),
    },
    {
      header: 'Rôle & Département',
      accessor: 'role',
      cell: (row: TeamMember) => (
        <div>
          <span className="text-sm font-medium text-[#0d0d0d] block">{row.role}</span>
          <span className="text-xs text-[#5c5c5c] block">{row.department}</span>
        </div>
      ),
    },
    {
      header: 'Niveau d\'accès',
      accessor: 'permissions',
      cell: (row: TeamMember) => {
        const badgeColors = {
          admin: 'bg-red-500/10 text-red-700 border-red-500/20',
          éditeur: 'bg-[#e8520a]/10 text-[#e8520a] border-[#e8520a]/20',
          lecteur: 'bg-gray-100 text-[#5c5c5c] border-black/[.08]',
        };
        return (
          <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-full border ${badgeColors[row.permissions]}`}>
            {row.permissions}
          </span>
        );
      },
    },
    {
      header: 'Action',
      accessor: 'id',
      cell: (row: TeamMember) => (
        <button
          onClick={() => handleDeleteClick(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150 cursor-pointer"
          title="Retirer l'accès"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-4">
        <div>
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion des Rôles &amp; Accès
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Attribuez des niveaux de droits d&apos;accès aux membres du comité d&apos;organisation du festival.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Ajouter un membre</span>
        </button>
      </section>

      {/* FORM MODAL (Overlay) */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setShowAddForm(false)}
          />

          {/* Modal Container */}
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-xl overflow-hidden z-10 transition-all duration-300">
            {/* Stripe decoration */}
            <div
              className="h-[3px]"
              style={{
                background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
              }}
            />

            {/* Header */}
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#E8520A]">
                <Shield className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">
                  Ajouter un collaborateur
                </h3>
              </div>
              <button
                onClick={() => setShowAddForm(false)}
                className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Nom complet</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ex: Yao Kouadio"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Email professionnel</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ex: yao.k@mila.ci"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Poste occupé</label>
                  <input
                    required
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="ex: Régisseur général"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Département</label>
                  <input
                    type="text"
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    placeholder="ex: Logistique & Accueil"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#E8520A]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Permissions / Droits</label>
                <select
                  value={perm}
                  onChange={(e) => setPerm(e.target.value as any)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-white outline-none focus:border-[#E8520A]"
                >
                  <option value="lecteur">Lecteur (Lecture Seule)</option>
                  <option value="éditeur">Éditeur (Modifications)</option>
                  <option value="admin">Administrateur (Tous droits + Connexion)</option>
                </select>
              </div>

              {/* Conditional Password field for Admins */}
              {perm === 'admin' && (
                <div className="p-4 bg-red-500/[0.03] border border-red-500/10 rounded-2xl space-y-2.5">
                  <div className="flex items-center gap-2 text-red-600">
                    <Lock className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase font-display tracking-wider">Configuration de Connexion</span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono uppercase tracking-wider text-[#5c5c5c] block">
                      Mot de passe d&apos;accès admin
                    </label>
                    <input
                      required
                      type="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mot de passe d'administration"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-white outline-none focus:border-red-500"
                    />
                    <p className="text-[9px] text-[#5C5C5C] leading-none mt-1 font-body">
                      * Ce collaborateur pourra se connecter sur l&apos;espace d&apos;administration avec son **email** comme identifiant et ce mot de passe.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-2 justify-end pt-4 border-t border-black/5">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 text-xs rounded-xl border border-black/[0.08] hover:bg-[#f5f0e8]/40 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-semibold cursor-pointer"
                >
                  Enregistrer l&apos;accès
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Retirer ce membre"
        message="Voulez-vous retirer ce membre de l'équipe d'organisation ? Cette action est irréversible."
        confirmLabel="Retirer"
      />

      {/* Main layout view */}
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] items-start">
        <DataTable
          columns={columns}
          data={team}
          searchPlaceholder="Rechercher par nom..."
          searchKey="name"
        />

        {/* Informational card on permissions */}
        <div className="bg-white rounded-[2rem] p-8 border border-black/[.06] shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-black/[.06] pb-3 text-[#e8520a]">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
              Règles de sécurité
            </h3>
          </div>
          <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">
            Les privilèges de l&apos;équipe déterminent les sections modifiables et l&apos;accès à la console :
          </p>
          <ul className="space-y-3 text-xs font-body text-[#0d0d0d]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5" />
              <div>
                <strong>Administrateur :</strong> Accès de connexion complet à l&apos;espace Admin. Droits étendus sur la billetterie et la modification de rôles d&apos;équipe.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e8520a] mt-1.5" />
              <div>
                <strong>Éditeur :</strong> Peut ajouter/retirer des livres et valider des participants. Ne peut pas modifier l&apos;équipe.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5" />
              <div>
                <strong>Lecteur :</strong> Accès en consultation simple. Utile pour les agents d&apos;accueil scannant les tickets aux portes.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
