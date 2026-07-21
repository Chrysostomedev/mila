"use client";

import { useState, useEffect } from 'react';
import { 
  Users, Award, BookOpen, Banknote, CalendarDays,
  TrendingUp, Activity, PieChart, ShieldAlert, CheckCircle2, 
  Clock, ArrowUpRight, Globe, Share2, HelpCircle, MessageSquare, X, Trash2, Plus 
} from 'lucide-react';
import Link from 'next/link';
import StatsCard from '../../../components/admin/data/StatsCard';

// ── Services Firebase ──────────────────────────────────────────────────────────
import { getAllLivres }      from '@/lib/services/livres';
import { getAllPartenaires } from '@/lib/services/partenaires';
import { getAllPays }        from '@/lib/services/paysInvites';
import { getAllActivites }   from '@/lib/services/programme';
import { getAllAuteurs }     from '@/lib/services/auteurs';
import { setAuteurHonneur, getAuteurHonneur } from '@/lib/services/auteurHonneur';
import {
  getParticipantsEditions, saveParticipantsEditions, ParticipantsEdition,
  getMotCommissaire, saveMotCommissaire, MotCommissaire
} from '../../../lib/data/mockData';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'activity'>('overview');

  // KPIs depuis Firebase
  const [nbAuteurs,     setNbAuteurs]     = useState(0);
  const [nbLivres,      setNbLivres]      = useState(0);
  const [nbSessions,    setNbSessions]    = useState(0);
  const [nbPartenaires, setNbPartenaires] = useState(0);
  const [nbPays,        setNbPays]        = useState(0);
  const [loadingKpis,   setLoadingKpis]   = useState(true);

  // Participants modal (garde localStorage pour l'instant)
  const [showParticipantsModal, setShowParticipantsModal] = useState(false);
  const [participantsEditions, setParticipantsEditions]   = useState<ParticipantsEdition[]>([]);
  const [peEdition, setPeEdition] = useState('MILA #9');
  const [peYear,    setPeYear]    = useState(2026);
  const [peCount,   setPeCount]   = useState(3500);

  // Mot du Commissaire modal (garde localStorage pour l'instant)
  const [showMotModal,    setShowMotModal]    = useState(false);
  const [motEdition,      setMotEdition]      = useState('');
  const [motYear,         setMotYear]         = useState(2026);
  const [motAuthorName,   setMotAuthorName]   = useState('');
  const [motAuthorTitle,  setMotAuthorTitle]  = useState('');
  const [motMessage,      setMotMessage]      = useState('');
  const [motSaveSuccess,  setMotSaveSuccess]  = useState(false);

  // ── Charger les KPIs Firebase au montage ──────────────────────────────────
  useEffect(() => {
    async function loadKpis() {
      try {
        const [auteurs, livres, sessions, partenaires, pays] = await Promise.all([
          getAllAuteurs(),
          getAllLivres(),
          getAllActivites(),
          getAllPartenaires(),
          getAllPays(),
        ]);
        setNbAuteurs(auteurs.length);
        setNbLivres(livres.length);
        setNbSessions(sessions.length);
        setNbPartenaires(partenaires.length);
        setNbPays(pays.length);
      } catch (e) {
        console.error('Erreur chargement KPIs:', e);
      } finally {
        setLoadingKpis(false);
      }
    }
    loadKpis();
    // localStorage (participants + mot commissaire)
    setParticipantsEditions(getParticipantsEditions());
    const mot = getMotCommissaire();
    setMotEdition(mot.edition);
    setMotYear(mot.year);
    setMotAuthorName(mot.authorName);
    setMotAuthorTitle(mot.authorTitle);
    setMotMessage(mot.message);
  }, []);

  // ── Handlers participants ──────────────────────────────────────────────────
  function handleAddParticipant(e: React.FormEvent) {
    e.preventDefault();
    const newEntry: ParticipantsEdition = {
      id: `pe-${Date.now()}`, edition: peEdition, year: peYear, count: peCount,
    };
    const updated = [...participantsEditions, newEntry];
    setParticipantsEditions(updated);
    saveParticipantsEditions(updated);
    setPeEdition('MILA #9'); setPeYear(2026); setPeCount(3500);
  }
  function handleDeleteParticipant(id: string) {
    const updated = participantsEditions.filter(p => p.id !== id);
    setParticipantsEditions(updated);
    saveParticipantsEditions(updated);
  }

  // ── Handler mot commissaire ───────────────────────────────────────────────
  function handleSaveMot(e: React.FormEvent) {
    e.preventDefault();
    if (!motEdition || !motAuthorName || !motMessage) return;
    const data: MotCommissaire = {
      edition: motEdition, year: motYear, authorName: motAuthorName,
      authorTitle: motAuthorTitle, message: motMessage, updatedAt: new Date().toISOString(),
    };
    saveMotCommissaire(data);
    setMotSaveSuccess(true);
    setTimeout(() => setMotSaveSuccess(false), 3000);
  }

  // ── Données chart (statiques pour l'instant) ──────────────────────────────
  const weeklySales = [
    { label: 'Sem 21', value: 85,  amount: '85k'  },
    { label: 'Sem 22', value: 120, amount: '120k' },
    { label: 'Sem 23', value: 195, amount: '195k' },
    { label: 'Sem 24', value: 310, amount: '310k' },
    { label: 'Sem 25', value: 480, amount: '480k' },
    { label: 'Sem 26', value: 650, amount: '650k' },
  ];
  const maxWeeklyValue = Math.max(...weeklySales.map(w => w.value));

  return (
    <div className="space-y-8">
      {/* Title & Tabs */}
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
          <button onClick={() => setShowParticipantsModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-display font-bold uppercase tracking-wider rounded-xl border border-[#1B6B3A]/30 text-[#1B6B3A] bg-[#1B6B3A]/5 hover:bg-[#1B6B3A]/10 transition cursor-pointer">
            <Users className="w-3.5 h-3.5" /> Participants
          </button>
          <button onClick={() => setShowMotModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-display font-bold uppercase tracking-wider rounded-xl border border-[#C8940A]/30 text-[#C8940A] bg-[#C8940A]/5 hover:bg-[#C8940A]/10 transition cursor-pointer">
            <MessageSquare className="w-3.5 h-3.5" /> Mot du Commissaire
          </button>
          <div className="flex bg-white border border-black/8 p-1 rounded-xl shrink-0">
            {(['overview','analytics','activity'] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  activeTab === tab ? 'bg-[#E8520A] text-white font-bold' : 'text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-black/5'
                }`}>
                {tab === 'overview' ? "Vue d'ensemble" : tab === 'analytics' ? 'Analyses avancées' : 'Activité système'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── PARTICIPANTS MODAL ── */}
      {showParticipantsModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowParticipantsModal(false)} />
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-lg overflow-hidden z-10">
            <div className="h-[3px]" style={{ background: 'repeating-linear-gradient(90deg,#1B6B3A 0,#1B6B3A 8px,#E8520A 8px,#E8520A 16px)' }} />
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#1B6B3A]">
                <Users className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">Enregistrer les Participants</h3>
              </div>
              <button onClick={() => setShowParticipantsModal(false)} className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <form onSubmit={handleAddParticipant} className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { label: 'Édition', type: 'text', val: peEdition, set: (v:any) => setPeEdition(v), placeholder: 'ex: MILA #9' },
                    { label: 'Année', type: 'number', val: peYear, set: (v:any) => setPeYear(Number(v)), placeholder: '' },
                    { label: 'Nombre', type: 'number', val: peCount, set: (v:any) => setPeCount(Number(v)), placeholder: '' },
                  ].map(f => (
                    <div key={f.label} className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">{f.label}</label>
                      <input required type={f.type} value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.placeholder}
                        className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#1B6B3A]" />
                    </div>
                  ))}
                </div>
                <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs rounded-xl bg-[#1B6B3A] hover:bg-[#145a2f] text-white font-bold transition cursor-pointer shadow-md">
                  <Plus className="w-3.5 h-3.5" /> Ajouter l&apos;édition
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
                      <button onClick={() => handleDeleteParticipant(pe.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-600 rounded-lg transition cursor-pointer">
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

      {/* ── MOT DU COMMISSAIRE MODAL ── */}
      {showMotModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMotModal(false)} />
          <div className="relative bg-white rounded-[2rem] shadow-2xl border border-black/10 w-full max-w-lg overflow-hidden z-10">
            <div className="h-[3px]" style={{ background: 'repeating-linear-gradient(90deg,#C8940A 0,#C8940A 8px,#0D0D0D 8px,#0D0D0D 16px)' }} />
            <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2 text-[#C8940A]">
                <MessageSquare className="w-5 h-5" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0d0d0d]">Mot du Commissaire</h3>
              </div>
              <button onClick={() => setShowMotModal(false)} className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>
            <form onSubmit={handleSaveMot} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {motSaveSuccess && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs rounded-xl font-body">✅ Le mot du commissaire a été sauvegardé.</div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Édition</label>
                  <input required type="text" value={motEdition} onChange={e => setMotEdition(e.target.value)} placeholder="ex: MILA #9"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Année</label>
                  <input required type="number" value={motYear} onChange={e => setMotYear(Number(e.target.value))}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Nom de l&apos;auteur</label>
                  <input required type="text" value={motAuthorName} onChange={e => setMotAuthorName(e.target.value)} placeholder="ex: Yao Kouadio"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Titre / Fonction</label>
                  <input type="text" value={motAuthorTitle} onChange={e => setMotAuthorTitle(e.target.value)} placeholder="ex: Commissaire Général"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A]" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">Message du Commissaire *</label>
                <textarea required value={motMessage} onChange={e => setMotMessage(e.target.value)} rows={5}
                  placeholder="Le message officiel du commissaire..."
                  className="w-full px-3 py-2.5 text-xs rounded-xl border border-black/[0.08] bg-[#f5f0e8]/50 focus:bg-white outline-none focus:border-[#C8940A] focus:ring-2 focus:ring-[#C8940A]/20 transition" />
              </div>
              <div className="flex justify-end border-t border-black/5 pt-4">
                <button type="submit" className="px-5 py-2.5 text-xs rounded-xl bg-[#C8940A] hover:bg-[#a87a08] text-white font-bold transition cursor-pointer shadow-md">
                  Sauvegarder le mot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── STATS CARDS (Firebase) ── */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Auteurs invités"      value={loadingKpis ? '…' : nbAuteurs}     icon={Award}      trend="Gabon + Côte d'Ivoire" trendType="neutral" color="gold" />
        <StatsCard title="Livres au catalogue"  value={loadingKpis ? '…' : nbLivres}      icon={BookOpen}   trend="Dont featured homepage" trendType="neutral" color="green" />
        <StatsCard title="Sessions au programme" value={loadingKpis ? '…' : nbSessions}   icon={CalendarDays} trend="Sur 3 jours de salon"  trendType="neutral" color="black" />
        <StatsCard title="Partenaires actifs"   value={loadingKpis ? '…' : nbPartenaires} icon={Users}      trend={`${nbPays} pays invités`} trendType="up"    color="orange" />
      </section>

      {/* ── TAB: Overview ── */}
      {activeTab === 'overview' && (
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-black/[.06] pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E8520A]" />
                <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Aperçu du festival</h3>
              </div>
              <Link href="/admin/programme" className="text-xs font-semibold text-[#e8520a] hover:underline">Voir le programme</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Pays invités',    val: nbPays,        color: '#E8520A' },
                { label: 'Auteurs',         val: nbAuteurs,     color: '#1B6B3A' },
                { label: 'Activités',       val: nbSessions,    color: '#C8940A' },
                { label: 'Partenaires',     val: nbPartenaires, color: '#0D0D0D' },
              ].map(item => (
                <div key={item.label} className="p-4 rounded-2xl border border-black/[.04] bg-[#F5F0E8]/30 flex flex-col gap-1">
                  <span className="text-2xl font-black font-display" style={{ color: item.color }}>
                    {loadingKpis ? '…' : item.val}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C5C5C]">{item.label}</span>
                </div>
              ))}
            </div>
           
          </section>

          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs flex flex-col gap-6">
            <div className="border-b border-black/[.06] pb-4">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Accès Rapides</h3>
            </div>
            <div className="space-y-3">
              {[
                { href: '/admin/galerie',    label: 'Gérer la galerie',     sub: `Photos publiées` },
                { href: '/admin/programme',  label: 'Éditer le programme',  sub: `${nbSessions} activités` },
                { href: '/admin/partenaires',label: 'Partenaires',          sub: `${nbPartenaires} actifs` },
                { href: '/admin/livres',     label: 'Catalogue livres',     sub: `${nbLivres} titres` },
                { href: '/admin/roles',      label: 'Équipe & Intervenants',sub: 'Accréditations' },
              ].map(item => (
                <Link key={item.href} href={item.href}
                  className="flex items-center justify-between p-3 rounded-2xl border border-black/[.04] hover:bg-[#f5f0e8]/40 transition group">
                  <div>
                    <span className="text-xs font-bold text-[#0d0d0d] block">{item.label}</span>
                    <span className="text-[10px] font-mono text-[#5C5C5C]">{loadingKpis ? '…' : item.sub}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#5C5C5C] group-hover:text-[#E8520A] transition" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ── TAB: Analytics ── */}
      {activeTab === 'analytics' && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
            <div>
              <span className="text-[9px] font-mono uppercase tracking-widest text-[#E8520A] font-bold">Volume des Ventes</span>
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d] mt-1">Progression Hebdomadaire (FCFA)</h3>
            </div>
            <div className="h-60 flex items-end justify-between gap-4 pt-10 border-b border-black/10 pb-2">
              {weeklySales.map((w) => {
                const heightPct = (w.value / maxWeeklyValue) * 100;
                return (
                  <div key={w.label} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                    <span className="text-[10px] font-mono font-bold bg-[#0D0D0D] text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none transform -translate-y-1">{w.amount}</span>
                    <div className="w-full bg-[#E8520A]/15 hover:bg-[#E8520A] rounded-t-lg transition-all duration-500 ease-out shadow-xs relative overflow-hidden" style={{ height: `${heightPct * 0.75}%` }}>
                      <div className="absolute inset-x-0 top-0 h-1 bg-white/30" />
                    </div>
                    <span className="text-[10px] font-mono text-[#5C5C5C] font-semibold mt-1">{w.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-3 text-xs text-[#5C5C5C] bg-[#F5F0E8]/40 p-4 rounded-xl border border-black/[0.04]">
              <TrendingUp className="w-5 h-5 text-[#1B6B3A] shrink-0" />
              <span>Le rythme de vente a doublé depuis le lancement du programme complet de la semaine 24.</span>
            </div>
          </section>

          <div className="space-y-8">
            <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-4">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Répartition du contenu</h3>
              <div className="space-y-3">
                {[
                  { label: 'Auteurs invités',  val: nbAuteurs,     max: 20, color: '#E8520A' },
                  { label: 'Livres catalogue', val: nbLivres,      max: 50, color: '#1B6B3A' },
                  { label: 'Activités',        val: nbSessions,    max: 20, color: '#C8940A' },
                  { label: 'Partenaires',      val: nbPartenaires, max: 20, color: '#0D0D0D' },
                ].map(item => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="font-bold" style={{ color: item.color }}>{item.label}</span>
                      <span>{loadingKpis ? '…' : item.val}</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((item.val / item.max) * 100, 100)}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-4">
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Canaux d&apos;Acquisition</h3>
              <div className="space-y-3">
                {[
                  { icon: Globe,     label: 'Site Web Direct',              pct: '58%', color: '#E8520A' },
                  { icon: Share2,    label: 'Réseaux Sociaux',              pct: '27%', color: '#1B6B3A' },
                  { icon: HelpCircle,label: 'Bouche à oreille / Presse',    pct: '15%', color: '#C8940A' },
                ].map(({ icon: Icon, label, pct, color }) => (
                  <div key={label} className="flex items-center justify-between p-3 bg-[#F5F0E8]/20 border border-black/[0.03] rounded-xl">
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" style={{ color }} />
                      <span className="text-xs font-semibold text-[#0D0D0D]">{label}</span>
                    </div>
                    <span className="text-xs font-mono font-bold">{pct}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}  

      {/* ── TAB: Activity ── */}
      {activeTab === 'activity' && (
        <section className="bg-white rounded-[2rem] p-6 sm:p-8 border border-black/[.06] shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-black/[.06] pb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#E8520A]" />
              <h3 className="text-base font-bold font-display uppercase tracking-wider text-[#0d0d0d]">Journal d&apos;activité système</h3>
            </div>
            <span className="text-[10px] font-mono text-[#5C5C5C] bg-[#F5F0E8] px-2.5 py-1 rounded-full uppercase tracking-wider">En direct</span>
          </div>
          <div className="relative border-l-2 border-[#F5F0E8] ml-4 pl-6 space-y-6 py-2">
            {[
              { color:'#E8520A', dept:'Secrétariat', time:"Aujourd'hui à 18h50", title:"Connexion réussie de l'administrateur", desc:"Adresse IP: 196.47.12.82 (Abidjan). Session de gestion ouverte." },
              { color:'#1B6B3A', dept:'Mise à jour',  time:"Aujourd'hui à 16h30", title:"Import de la base des livres de Bessora", desc:"L'ouvrage historique a été intégré à la base de données Firestore." },
              { color:'#C8940A', dept:'Inscription',  time:"Aujourd'hui à 14h15", title:"Nouvelle photo galerie uploadée", desc:"Photo MILA #8 ajoutée à la collection galerie avec statut publie=true." },
              { color:'#0D0D0D', dept:'Système',      time:"Hier à 11h00",        title:"Sauvegarde automatique Firestore", desc:"Backup de sécurité effectué. Toutes les collections synchronisées." },
            ].map((ev, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center shadow-xs" style={{ backgroundColor: ev.color }} />
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#5C5C5C]">
                    <span>{ev.time}</span><span>•</span>
                    <span className="font-bold" style={{ color: ev.color }}>{ev.dept}</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#0D0D0D] mt-1">{ev.title}</h4>
                  <p className="text-[11px] text-[#5C5C5C] mt-1">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}