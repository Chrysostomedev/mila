"use client";

import { useState } from 'react';
import DataTable from '../../../components/admin/data/DataTable';
import { UserCheck, ShieldAlert, PlusCircle, Trash2 } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  permissions: 'admin' | 'éditeur' | 'lecteur';
  email: string;
}

const initialTeam: TeamMember[] = [
  { id: '1', name: 'Yao Kouadio', role: 'Président du Comité', department: 'Direction Générale', permissions: 'admin', email: 'yao.k@mila.ci' },
  { id: '2', name: 'Aïssa Diallo', role: 'Coordinatrice Programmation', department: 'Littérature & Conférences', permissions: 'éditeur', email: 'aissa.d@mila.ci' },
  { id: '3', name: 'Koffi Serge', role: 'Trésorier Principal', department: 'Finances & Billetterie', permissions: 'admin', email: 'serge.k@mila.ci' },
  { id: '4', name: 'Emeka Christian', role: 'Chargé de Relation Médias', department: 'Communication', permissions: 'lecteur', email: 'emeka.c@mila.ci' },
];

export default function AdminRolesPage() {
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [dept, setDept] = useState('');
  const [perm, setPerm] = useState<'admin' | 'éditeur' | 'lecteur'>('lecteur');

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
    };

    setTeam([...team, newMember]);
    setName('');
    setEmail('');
    setRole('');
    setDept('');
    setPerm('lecteur');
    setShowAddForm(false);
  }

  function handleDelete(id: string) {
    if (confirm('Voulez-vous retirer ce membre de l\'équipe d\'organisation ?')) {
      setTeam(team.filter((m) => m.id !== id));
    }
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
          onClick={() => handleDelete(row.id)}
          className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          title="Retirer l'accès"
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
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion des Rôles & Accès
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Attribuez des niveaux de droits d'accès aux membres du comité d'organisation du festival.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Ajouter un membre</span>
        </button>
      </section>

      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-white p-6 rounded-2xl border border-black/[.06] shadow-md grid gap-4 max-w-2xl">
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d] border-b border-black/[.04] pb-2">
            Inviter un collaborateur dans l'équipe
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom complet"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email professionnel"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              required
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Poste (ex: Régisseur)"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
            <input
              type="text"
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              placeholder="Département (ex: Logistique)"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
            <select
              value={perm}
              onChange={(e) => setPerm(e.target.value as any)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-white outline-none"
            >
              <option value="lecteur">Lecteur (Lecture Seule)</option>
              <option value="éditeur">Éditeur (Modifications)</option>
              <option value="admin">Administrateur (Tous droits)</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2.5 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 text-xs rounded-xl bg-[#0d0d0d] hover:bg-[#e8520a] text-white font-semibold"
            >
              Enregistrer l'accès
            </button>
          </div>
        </form>
      )}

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
            Les niveaux de privilèges déterminent les sections modifiables :
          </p>
          <ul className="space-y-3 text-xs font-body text-[#0d0d0d]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5" />
              <div>
                <strong>Admin :</strong> Accès total y compris finances et modification de rôles d'équipe.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e8520a] mt-1.5" />
              <div>
                <strong>Éditeur :</strong> Peut ajouter/retirer des livres et valider des participants. Ne peut pas modifier les finances.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5" />
              <div>
                <strong>Lecteur :</strong> Accès en consultation simple. Utile pour les agents d'accueil scannant les badges.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
