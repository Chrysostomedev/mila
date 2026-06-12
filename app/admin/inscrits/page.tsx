"use client";

import { useEffect, useState } from 'react';
import { getStoredRegistrations, saveRegistrations, Registration } from '../../../lib/data/mockData';
import DataTable from '../../../components/admin/data/DataTable';
import { CheckCircle2, AlertTriangle, Trash2, PlusCircle, RefreshCw } from 'lucide-react';
import ConfirmModal from '../../../components/admin/data/ConfirmModal';

export default function AdminInscritsPage() {
  const [regs, setRegs] = useState<Registration[]>([]);
  const [filterTicket, setFilterTicket] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTicket, setNewTicket] = useState<'standard' | 'pro' | 'vip'>('standard');

  useEffect(() => {
    setRegs(getStoredRegistrations());
  }, []);

  function toggleStatus(id: string, current: string) {
    const updated = regs.map((r) => {
      if (r.id === id) {
        const nextStatus: 'validé' | 'suspendu' | 'en attente' =
          current === 'validé' ? 'suspendu' : 'validé';
        return { ...r, status: nextStatus };
      }
      return r;
    });
    setRegs(updated);
    saveRegistrations(updated);
  }

  function handleDeleteClick(id: string) {
    setDeleteTarget(id);
    setShowDeleteConfirm(true);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      const updated = regs.filter((r) => r.id !== deleteTarget);
      setRegs(updated);
      saveRegistrations(updated);
    }
    setDeleteTarget(null);
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newName || !newEmail) return;

    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      name: newName,
      email: newEmail,
      ticket: newTicket,
      status: 'validé',
      date: new Date().toISOString().split('T')[0],
    };

    const updated = [...regs, newReg];
    setRegs(updated);
    saveRegistrations(updated);

    // Reset form
    setNewName('');
    setNewEmail('');
    setNewTicket('standard');
    setShowAddForm(false);
  }

  // Filter based on dropdown
  const filteredRegs = filterTicket === 'all'
    ? regs
    : regs.filter((r) => r.ticket === filterTicket);

  // Table columns definition
  const columns = [
    {
      header: 'Nom complet',
      accessor: 'name',
      cell: (row: Registration) => (
        <div>
          <span className="font-semibold text-[#0d0d0d] block">{row.name}</span>
          <span className="text-[11px] text-[#5c5c5c] block font-mono">{row.email}</span>
        </div>
      ),
    },
    {
      header: 'Date d\'inscription',
      accessor: 'date',
      cell: (row: Registration) => (
        <span className="text-xs font-mono text-[#5c5c5c]">{row.date}</span>
      ),
    },
    {
      header: 'Type de billet',
      accessor: 'ticket',
      cell: (row: Registration) => {
        const ticketColors = {
          standard: 'bg-[#5c5c5c]/10 text-[#5c5c5c] border-black/[.08]',
          pro: 'bg-[#1b6b3a]/10 text-[#1b6b3a] border-[#1b6b3a]/20',
          vip: 'bg-[#e8520a]/10 text-[#e8520a] border-[#e8520a]/20',
        };
        return (
          <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2.5 py-1 rounded-full border ${ticketColors[row.ticket]}`}>
            Pass {row.ticket}
          </span>
        );
      },
    },
    {
      header: 'Statut du ticket',
      accessor: 'status',
      cell: (row: Registration) => {
        const statusColors = {
          validé: 'bg-[#1b6b3a]/10 text-[#1b6b3a]',
          suspendu: 'bg-red-500/10 text-red-600',
          'en attente': 'bg-amber-500/10 text-amber-600',
        };
        return (
          <span className={`text-[10px] capitalize font-body px-2.5 py-1 rounded-full font-semibold ${statusColors[row.status]}`}>
            {row.status}
          </span>
        );
      },
    },
    {
      header: 'Actions',
      accessor: 'id',
      cell: (row: Registration) => (
        <div className="flex gap-2">
          {/* Toggle status */}
          <button
            onClick={() => toggleStatus(row.id, row.status)}
            title={row.status === 'validé' ? 'Suspendre' : 'Valider'}
            className="p-2 bg-[#f5f0e8] hover:bg-[#0d0d0d] hover:text-white rounded-xl transition duration-150 text-[#0d0d0d]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          
          {/* Delete */}
          <button
            onClick={() => handleDeleteClick(row.id)}
            title="Supprimer"
            className="p-2 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition duration-150"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
            Gestion des participants
          </h2>
          <p className="text-xs text-[#5c5c5c] font-body mt-1">
            Validez les badges, ajoutez de nouvelles inscriptions et surveillez la base d'inscrits en direct.
          </p>
        </div>

        <div className="flex gap-3">
          {/* Filter dropdown */}
          <select
            value={filterTicket}
            onChange={(e) => setFilterTicket(e.target.value)}
            className="px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-white outline-none font-display uppercase tracking-wider text-[#0d0d0d]"
          >
            <option value="all">Tous les Passes</option>
            <option value="standard">Standard</option>
            <option value="pro">Professionnel</option>
            <option value="vip">VIP</option>
          </select>

          {/* Trigger Add Form */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#e8520a] hover:bg-[#c4400a] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider font-display transition"
          >
            <PlusCircle className="w-4 h-4 shrink-0" />
            <span>Ajouter</span>
          </button>
        </div>
      </section>

      {/* Add Form overlay/card */}
      {showAddForm && (
        <form onSubmit={handleAdd} className="bg-white p-6 rounded-2xl border border-black/[.06] shadow-md grid gap-4 max-w-xl">
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-[#0d0d0d] border-b border-black/[.04] pb-2">
            Inscrire manuellement un participant
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nom complet"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
            <input
              required
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:items-center">
            <select
              value={newTicket}
              onChange={(e) => setNewTicket(e.target.value as any)}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-black/[.08] bg-white outline-none"
            >
              <option value="standard">Pass Standard (Gratuit)</option>
              <option value="pro">Pass Pro (10 000 XOF)</option>
              <option value="vip">Pass VIP (25 000 XOF)</option>
            </select>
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
                Enregistrer
              </button>
            </div>
          </div>
        </form>
      )}

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleDeleteConfirm}
        variant="danger"
        title="Supprimer l'inscription"
        message="Voulez-vous vraiment supprimer cette inscription ?"
        confirmLabel="Supprimer"
      />

      {/* Reusable Data Table */}
      <DataTable
        columns={columns}
        data={filteredRegs}
        searchPlaceholder="Rechercher par nom..."
        searchKey="name"
      />
    </div>
  );
}
