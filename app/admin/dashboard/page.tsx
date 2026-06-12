"use client";

import { useEffect, useState } from 'react';
import { 
  Users, Award, BookOpen, Banknote, CalendarDays, ArrowRight, 
  TrendingUp, Activity, PieChart, ShieldAlert, CheckCircle2, 
  Clock, ArrowUpRight, Globe, Share2, HelpCircle, MessageSquare, X, Trash2, Plus 
} from 'lucide-react';
import Link from 'next/link';
import StatsCard from '../../../components/admin/data/StatsCard';
import { 
  getStoredRegistrations, mockAuteurs, mockSessions, Registration,
  getParticipantsEditions, saveParticipantsEditions, ParticipantsEdition,
  getMotCommissaire, saveMotCommissaire, MotCommissaire
} from '../../../lib/data/mockData';

export default function AdminDashboardPage() {
  const [regs, setRegs] = useState<Registration[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'activity'>('overview');

  // Participants modal state
  const [showParticipantsModal, setShowParticipantsModal] = useState(false);
  const [participantsEditions, setParticipantsEditions] = useState<ParticipantsEdition[]>([]);
  const [peEdition, setPeEdition] = useState('MILA #9');
  const [peYear, setPeYear] = useState(2026);
  const [peCount, setPeCount] = useState(3500);

  // Mot du Commissaire modal state
  const [showMotModal, setShowMotModal] = useState(false);
  const [motEdition, setMotEdition] = useState('');
  const [motYear, setMotYear] = useState(2026);
  const [motAuthorName, setMotAuthorName] = useState('');
  const [motAuthorTitle, setMotAuthorTitle] = useState('');
  const [motMessage, setMotMessage] = useState('');
  const [motSaveSuccess, setMotSaveSuccess] = useState(false);

  useEffect(() => {
    // Read registrations from storage
    setRegs(getStoredRegistrations());
    // Load participants editions
    setParticipantsEditions(getParticipantsEditions());
    // Load mot du commissaire
    const mot = getMotCommissaire();
    setMotEdition(mot.edition);
    setMotYear(mot.year);
    setMotAuthorName(mot.authorName);
    setMotAuthorTitle(mot.authorTitle);
    setMotMessage(mot.message);
  }, []);

  // Compute metrics
  const totalInscrits = regs.length;
  const countAuteurs = mockAuteurs.length;
  const countSessions = mockSessions.length;

  const revenue = regs
    .filter((r) => r.status === 'validé')
    .reduce((acc, r) => {
      if (r.ticket === 'vip') return acc + 25000;
      if (r.ticket === 'pro') return acc + 10000;
      return acc;
    }, 0);

  // Distribution details
  const ticketCounts = regs.reduce(
    (acc, r) => {
      acc[r.ticket] = (acc[r.ticket] || 0) + 1;
      return acc;
    },
    { standard: 0, pro: 0, vip: 0 }
  );

  // Status breakdown
  const statusCounts = regs.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    },
    { 'validé': 0, 'suspendu': 0, 'en attente': 0 }
  );

  // Last 4 registrations
  const recentRegistrations = [...regs].reverse().slice(0, 4);

  // Mock weekly sales data for the chart (value is XOF in thousands)
  const weeklySales = [
    { label: 'Sem 21', value: 85, amount: '85k' },
    { label: 'Sem 22', value: 120, amount: '120k' },
    { label: 'Sem 23', value: 195, amount: '195k' },
    { label: 'Sem 24', value: 310, amount: '310k' },
    { label: 'Sem 25', value: 480, amount: '480k' },
    { label: 'Sem 26', value: 650, amount: '650k' },
  ];
  const maxWeeklyValue = Math.max(...weeklySales.map(w => w.value));

  // Participants handlers
  function handleAddParticipant(e: React.FormEvent) {
    e.preventDefault();
    if (!peEdition || !peYear || !peCount) return;
    const newEntry: ParticipantsEdition = {
      id: `pe-${Date.now()}`,
      edition: peEdition,
      year: peYear,
      count: peCount,
    };
    const updated = [...participantsEditions, newEntry];
    setParticipantsEditions(updated);
    saveParticipantsEditions(updated);
    setPeEdition('MILA #9');
    setPeYear(2026);
    setPeCount(3500);
  }

  function handleDeleteParticipant(id: string) {
    const updated = participantsEditions.filter(p => p.id !== id);
    setParticipantsEditions(updated);
    saveParticipantsEditions(updated);
  }

  // Mot du Commissaire handler
  function handleSaveMot(e: React.FormEvent) {
    e.preventDefault();
    if (!motEdition || !motAuthorName || !motMessage) return;
    const data: MotCommissaire = {
      edition: motEdition,
      year: motYear,
      authorName: motAuthorName,
      authorTitle: motAuthorTitle,
      message: motMessage,
      updatedAt: new Date().toISOString(),
    };
    saveMotCommissaire(data);
    setMotSaveSuccess(true);
    setTimeout(() => setMotSaveSuccess(false), 3000);
  }

  return (
    <div className="space-y-8">
      {/* Title & Tabs Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/8 pb-4">
        <div>
          <h2 className="font-display text-2xl font-black uppercase tracking-wide text-[#0D0D0D]">
            Tableau de Bord Administrateur
          </h2>
          <p className="text-xs text-[#5C5C5C] mt-1 font-body">
            Gérez la logistique, la billetterie et la programmation culturelle du salon.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Action buttons */}
          <button
            onClick={() => setShowParticipantsModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-display font-bold uppercase tracking-wider rounded-xl border border-[#1B6B3A]/30 text-[#1B6B3A] bg-[#1B6B3A]/5 hover:bg-[#1B6B3A]/10 transition cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" />
            Participants
          </button>
          <button
            onClick={() => setShowMotModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-display font-bold uppercase tracking-wider rounded-xl border border-[#C8940A]/30 text-[#C8940A] bg-[#C8940A]/5 hover:bg-[#C8940A]/10 transition cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Mot du Commissaire
          </button>

          {/* Tab switcher */}
          <div className="flex bg-white border border-black/8 p-1 rounded-xl shrink-0">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#E8520A] text-white font-bold'
                  : 'text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-black/5'
              }`}
            >
              Vue d&apos;ensemble
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-[#E8520A] text-white font-bold'
                  : 'text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-black/5'
              }`}
            >
              Analyses avancées
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === 'activity'
                  ? 'bg-[#E8520A] text-white font-bold'
                  : 'text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-black/5'
              }`}
            >
              Activité système
            </button>
          </div>
        </div>
      </div>

      {/* ───── PARTICIPANTS MODAL ───── */}
      {showParticipantsModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowParticipantsModal(false)} />
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-lg overflow-hidden z-10">
            <div className="h-[3px]" style={{ background: 'repeating-linear-gradient(90deg,#1B6B3A 0,#1B6B3A 8px,#E8520A 8px,#E8520A 16px)' }} />
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#1B6B3A]">
                <Users className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">
                  Enregistrer les Participants
                </h3>
              </div>
              <button onClick={() => setShowParticipantsModal(false)} className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <form onSubmit={handleAddParticipant} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Édition</label>
                    <input
                      required
                      type="text"
                      value={peEdition}
                      onChange={(e) => setPeEdition(e.target.value)}
                      placeholder="ex: MILA #9"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#1B6B3A]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Année</label>
                    <input
                      required
                      type="number"
                      value={peYear}
                      onChange={(e) => setPeYear(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#1B6B3A]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Nombre</label>
                    <input
                      required
                      type="number"
                      value={peCount}
                      onChange={(e) => setPeCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#1B6B3A]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs rounded-xl bg-[#1B6B3A] hover:bg-[#145a2f] text-white font-bold transition cursor-pointer shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Ajouter l&apos;édition
                </button>
              </form>

              {participantsEditions.length > 0 && (
                <div className="border-t border-black/5 pt-4 space-y-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Éditions enregistrées</h4>
                  {participantsEditions.map((pe) => (
                    <div key={pe.id} className="flex items-center justify-between p-3 bg-[#F5F0E8]/30 border border-black/[0.04] rounded-xl">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-[#0d0d0d] block">{pe.edition}</span>
                        <span className="text-[10px] font-mono text-[#5C5C5C]">{pe.year} — {pe.count.toLocaleString('fr-FR')} participants</span>
                      </div>
                      <button
                        onClick={() => handleDeleteParticipant(pe.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ───── MOT DU COMMISSAIRE MODAL ───── */}
      {showMotModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMotModal(false)} />
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-lg overflow-hidden z-10">
            <div className="h-[3px]" style={{ background: 'repeating-linear-gradient(90deg,#C8940A 0,#C8940A 8px,#0D0D0D 8px,#0D0D0D 16px)' }} />
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#C8940A]">
                <MessageSquare className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">
                  Mot du Commissaire
                </h3>
              </div>
              <button onClick={() => setShowMotModal(false)} className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>

            <form onSubmit={handleSaveMot} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {motSaveSuccess && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl font-body">
                  ✅ Le mot du commissaire a été sauvegardé avec succès.
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Édition</label>
                  <input
                    required
                    type="text"
                    value={motEdition}
                    onChange={(e) => setMotEdition(e.target.value)}
                    placeholder="ex: MILA #9"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Année</label>
                  <input
                    required
                    type="number"
                    value={motYear}
                    onChange={(e) => setMotYear(Number(e.target.value))}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Nom de l&apos;auteur</label>
                  <input
                    required
                    type="text"
                    value={motAuthorName}
                    onChange={(e) => setMotAuthorName(e.target.value)}
                    placeholder="ex: Yao Kouadio"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Titre / Fonction</label>
                  <input
                    type="text"
                    value={motAuthorTitle}
                    onChange={(e) => setMotAuthorTitle(e.target.value)}
                    placeholder="ex: Commissaire Général"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Message du Commissaire *</label>
                <textarea
                  required
                  value={motMessage}
                  onChange={(e) => setMotMessage(e.target.value)}
                  rows={5}
                  placeholder="Le message officiel du commissaire pour cette édition..."
                  className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition"
                />
              </div>

              <div className="flex justify-end border-t border-black/5 pt-4">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs rounded-xl bg-[#C8940A] hover:bg-[#a87a08] text-white font-bold transition cursor-pointer shadow-md"
                >
                  Sauvegarder le mot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stats Cards grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Inscriptions totales"
          value={totalInscrits}
          icon={Users}
          trend="+18% vs mois dernier"
          trendType="up"
          color="orange"
        />
        <StatsCard
          title="Revenus générés"
          value={`${revenue.toLocaleString('fr-FR')} XOF`}
          icon={Banknote}
          trend="Pass Pro & VIP validés"
          trendType="neutral"
          color="green"
        />
        <StatsCard
          title="Auteurs invités"
          value={countAuteurs}
          icon={Award}
          trend="Gabon + Côte d'Ivoire"
          trendType="neutral"
          color="gold"
        />
        <StatsCard
          title="Sessions au programme"
          value={countSessions}
          icon={CalendarDays}
          trend="Sur 3 jours de salon"
          trendType="neutral"
          color="black"
        />
      </section>

      {/* TAB CONTENT: Overview */}
      {activeTab === 'overview' && (
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          {/* Recent Inscriptions */}
          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-black/[.06] pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E8520A]" />
                <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
                  Inscriptions récentes
                </h3>
              </div>
              <Link
                href="/admin/inscrits"
                className="text-xs font-semibold text-[#e8520a] hover:underline"
              >
                Gérer les participants
              </Link>
            </div>

            <div className="space-y-4">
              {recentRegistrations.map((r) => {
                const ticketColors = {
                  standard: 'bg-[#5c5c5c]/10 text-[#5c5c5c]',
                  pro: 'bg-[#1b6b3a]/10 text-[#1b6b3a]',
                  vip: 'bg-[#e8520a]/10 text-[#e8520a]',
                };

                const statusColors = {
                  validé: 'text-[#1b6b3a] before:bg-[#1b6b3a]',
                  suspendu: 'text-red-600 before:bg-red-600',
                  'en attente': 'text-amber-500 before:bg-amber-500',
                };

                return (
                  <div
                    key={r.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-black/[.04] hover:bg-[#f5f0e8]/20 transition duration-200"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#0d0d0d] font-body">{r.name}</p>
                      <p className="text-xs text-[#5c5c5c] font-mono">{r.email}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded ${ticketColors[r.ticket]}`}>
                        Pass {r.ticket}
                      </span>
                      <span className={`text-xs capitalize font-body pl-3 relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full ${statusColors[r.status]}`}>
                        {r.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Tickets Breakdown */}
          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs flex flex-col justify-between gap-6">
            <div className="border-b border-black/[.06] pb-4">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
                Répartition des Passes
              </h3>
            </div>

            <div className="space-y-5">
              {/* VIP Pass */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="uppercase text-[#e8520a] font-bold">Pass VIP</span>
                  <span>{ticketCounts.vip} ({(totalInscrits > 0 ? (ticketCounts.vip / totalInscrits * 100).toFixed(0) : 0)}%)</span>
                </div>
                <div className="h-2.5 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#e8520a] rounded-full transition-all duration-500"
                    style={{ width: `${totalInscrits > 0 ? (ticketCounts.vip / totalInscrits) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Pro Pass */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="uppercase text-[#1b6b3a] font-bold">Pass PRO</span>
                  <span>{ticketCounts.pro} ({(totalInscrits > 0 ? (ticketCounts.pro / totalInscrits * 100).toFixed(0) : 0)}%)</span>
                </div>
                <div className="h-2.5 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1b6b3a] rounded-full transition-all duration-500"
                    style={{ width: `${totalInscrits > 0 ? (ticketCounts.pro / totalInscrits) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Standard Pass */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="uppercase text-[#5c5c5c] font-bold">Pass STANDARD</span>
                  <span>{ticketCounts.standard} ({(totalInscrits > 0 ? (ticketCounts.standard / totalInscrits * 100).toFixed(0) : 0)}%)</span>
                </div>
                <div className="h-2.5 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5c5c5c] rounded-full transition-all duration-500"
                    style={{ width: `${totalInscrits > 0 ? (ticketCounts.standard / totalInscrits) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#f5f0e8]/50 border border-black/[.04] text-[11px] text-[#5c5c5c] leading-relaxed">
              💡 <strong>Note de trésorerie :</strong> Les passes Pro (10 000 XOF) et VIP (25 000 XOF) contribuent à financer les déjeuners littéraires et la sécurité du festival.
            </div>
          </section>
        </div>
      )}

      {/* TAB CONTENT: Analytics */}
      {activeTab === 'analytics' && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Vertical Bar Chart (Weekly Revenue Growth) */}
          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#E8520A] font-bold">Volume des Ventes</span>
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d] mt-1">
                Progression Hebdomadaire (FCFA)
              </h3>
            </div>

            <div className="h-60 flex items-end justify-between gap-4 pt-10 border-b border-black/10 pb-2">
              {weeklySales.map((w) => {
                const heightPct = (w.value / maxWeeklyValue) * 100;
                return (
                  <div key={w.label} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                    {/* Tooltip value */}
                    <span className="text-[10px] font-mono font-bold bg-[#0D0D0D] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none transform -translate-y-1">
                      {w.amount}
                    </span>
                    
                    {/* The bar */}
                    <div 
                      className="w-full bg-[#E8520A]/15 hover:bg-[#E8520A] rounded-t-lg transition-all duration-500 ease-out shadow-xs relative overflow-hidden"
                      style={{ height: `${heightPct * 0.75}%` }}
                    >
                      {/* Highlight inner glow */}
                      <div className="absolute inset-x-0 top-0 h-1 bg-white/30" />
                    </div>

                    <span className="text-[10px] font-mono text-[#5C5C5C] font-semibold mt-1">
                      {w.label}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <div className="flex items-center gap-3 text-xs text-[#5C5C5C] bg-[#F5F0E8]/40 p-4 rounded-xl border border-black/[0.04]">
              <TrendingUp className="w-5 h-5 text-[#1B6B3A] shrink-0" />
              <span>
                Le rythme de vente a doublé depuis le lancement du programme complet de la semaine 24.
              </span>
            </div>
          </section>

          {/* Verification Status & Sources */}
          <div className="space-y-8">
            {/* Verification rates */}
            <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
                État de Validation des Inscriptions
              </h3>

              <div className="grid grid-cols-3 gap-4 text-center">
                {/* Validated */}
                <div className="bg-green-50 border border-green-200/50 p-4 rounded-2xl flex flex-col items-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mb-1" />
                  <span className="text-xl font-bold font-display text-green-700">{statusCounts['validé']}</span>
                  <span className="text-[9px] font-mono text-green-600 uppercase tracking-widest mt-1">Validées</span>
                </div>
                {/* Pending */}
                <div className="bg-amber-50 border border-amber-200/50 p-4 rounded-2xl flex flex-col items-center">
                  <Clock className="w-5 h-5 text-amber-500 mb-1" />
                  <span className="text-xl font-bold font-display text-amber-600">{statusCounts['en attente']}</span>
                  <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest mt-1">En attente</span>
                </div>
                {/* Suspended */}
                <div className="bg-red-50 border border-red-200/50 p-4 rounded-2xl flex flex-col items-center">
                  <ShieldAlert className="w-5 h-5 text-red-600 mb-1" />
                  <span className="text-xl font-bold font-display text-red-700">{statusCounts['suspendu']}</span>
                  <span className="text-[9px] font-mono text-red-600 uppercase tracking-widest mt-1">Suspendues</span>
                </div>
              </div>

              {/* Progress bar stack */}
              <div>
                <div className="flex justify-between text-[10px] font-mono mb-2 text-[#5C5C5C]">
                  <span>Ratio de conversion</span>
                  <span>{((statusCounts['validé'] / (totalInscrits || 1)) * 100).toFixed(0)}% validé</span>
                </div>
                <div className="h-3.5 w-full bg-black/5 rounded-full overflow-hidden flex">
                  <div className="bg-[#1b6b3a] h-full" style={{ width: `${(statusCounts['validé'] / (totalInscrits || 1)) * 100}%` }} title="Validé" />
                  <div className="bg-[#C8940A] h-full" style={{ width: `${(statusCounts['en attente'] / (totalInscrits || 1)) * 100}%` }} title="En attente" />
                  <div className="bg-red-600 h-full" style={{ width: `${(statusCounts['suspendu'] / (totalInscrits || 1)) * 100}%` }} title="Suspendu" />
                </div>
              </div>
            </section>

            {/* Referral channels */}
            <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-4">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d] mb-2">
                Canaux d&apos;Acquisition
              </h3>

              <div className="space-y-3">
                {/* Channel 1 */}
                <div className="flex items-center justify-between p-3 bg-[#F5F0E8]/20 border border-black/[0.03] rounded-xl">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-[#E8520A]" />
                    <span className="text-xs font-semibold text-[#0D0D0D]">Site Web Direct</span>
                  </div>
                  <span className="text-xs font-mono font-bold">58%</span>
                </div>

                {/* Channel 2 */}
                <div className="flex items-center justify-between p-3 bg-[#F5F0E8]/20 border border-black/[0.03] rounded-xl">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-4 h-4 text-[#1B6B3A]" />
                    <span className="text-xs font-semibold text-[#0D0D0D]">Réseaux Sociaux</span>
                  </div>
                  <span className="text-xs font-mono font-bold">27%</span>
                </div>

                {/* Channel 3 */}
                <div className="flex items-center justify-between p-3 bg-[#F5F0E8]/20 border border-black/[0.03] rounded-xl">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#C8940A]" />
                    <span className="text-xs font-semibold text-[#0D0D0D]">Bouche à oreille / Presse</span>
                  </div>
                  <span className="text-xs font-mono font-bold">15%</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Activity logs */}
      {activeTab === 'activity' && (
        <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-black/[.06] pb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#E8520A]" />
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
                Journal d&apos;activité système
              </h3>
            </div>
            <span className="text-[10px] font-mono text-[#5C5C5C] bg-[#F5F0E8] px-2.5 py-1 rounded-full uppercase tracking-wider">
              En direct
            </span>
          </div>

          {/* Timeline events */}
          <div className="relative border-l-2 border-[#F5F0E8] ml-4 pl-6 space-y-6 py-2">
            
            {/* Event 1 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#E8520A] border-2 border-white flex items-center justify-center shadow-xs" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#5C5C5C]">
                  <span>Aujourd&apos;hui à 18h50</span>
                  <span>•</span>
                  <span className="font-bold text-[#E8520A]">Secrétariat</span>
                </div>
                <h4 className="text-xs font-bold text-[#0D0D0D] mt-1">Connexion réussie de l&apos;administrateur</h4>
                <p className="text-[11px] text-[#5C5C5C] mt-1">Adresse IP: 196.47.12.82 (Abidjan). Session de gestion ouverte.</p>
              </div>
            </div>

            {/* Event 2 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#1B6B3A] border-2 border-white flex items-center justify-center shadow-xs" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#5C5C5C]">
                  <span>Aujourd&apos;hui à 16h30</span>
                  <span>•</span>
                  <span className="font-bold text-[#1B6B3A]">Mise à jour</span>
                </div>
                <h4 className="text-xs font-bold text-[#0D0D0D] mt-1">Import de la base des livres de Bessora</h4>
                <p className="text-[11px] text-[#5C5C5C] mt-1">L&apos;ouvrage historique &quot;Vous, les ancêtres&quot; a été intégré à la base de données locale.</p>
              </div>
            </div>

            {/* Event 3 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#C8940A] border-2 border-white flex items-center justify-center shadow-xs" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#5C5C5C]">
                  <span>Aujourd&apos;hui à 14h15</span>
                  <span>•</span>
                  <span className="font-bold text-[#C8940A]">Inscription</span>
                </div>
                <h4 className="text-xs font-bold text-[#0D0D0D] mt-1">Création de billet VIP</h4>
                <p className="text-[11px] text-[#5C5C5C] mt-1">Formulaire de participant soumis par Emeka Koffi (Ticket ID: reg-001).</p>
              </div>
            </div>

            {/* Event 4 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-white flex items-center justify-center shadow-xs" />
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#5C5C5C]">
                  <span>Hier à 11h00</span>
                  <span>•</span>
                  <span className="font-bold text-[#0D0D0D]">Système</span>
                </div>
                <h4 className="text-xs font-bold text-[#0D0D0D] mt-1">Sauvegarde automatique effectuée</h4>
                <p className="text-[11px] text-[#5C5C5C] mt-1">Archive de sécurité stockée avec succès. 12 entrées enregistrées.</p>
              </div>
            </div>

          </div>
        </section>
      )}
    </div>
  );
}
