"use client";

import { useEffect, useState } from 'react';
import { Users, Award, BookOpen, Banknote, CalendarDays, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import StatsCard from '../../../components/admin/data/StatsCard';
import { getStoredRegistrations, mockAuteurs, mockSessions, Registration } from '../../../lib/data/mockData';

export default function AdminDashboardPage() {
  const [regs, setRegs] = useState<Registration[]>([]);

  useEffect(() => {
    // Read registrations from storage
    setRegs(getStoredRegistrations());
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

  // Last 4 registrations
  const recentRegistrations = [...regs].reverse().slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <section className="bg-[#0d0d0d] text-[#f5f0e8] p-8 rounded-[2rem] relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(232,82,10,0.15),transparent)]" />
        <div className="space-y-2 relative">
          <span className="text-[10px] font-mono text-[#e8520a] uppercase tracking-widest bg-[#e8520a]/10 px-3 py-1 rounded-full">
            MILA #9 Abidjan
          </span>
          <h2 className="text-3xl font-black font-display uppercase tracking-wide mt-2">
            Ravi de vous revoir !
          </h2>
          <p className="text-xs text-[#a8a8a8] font-body max-w-lg">
            Voici les mesures de participation et de logistique du festival de cette année. La billetterie est active.
          </p>
        </div>
        <div className="shrink-0 flex gap-3 relative">
          <Link
            href="/admin/inscrits"
            className="inline-flex items-center gap-2 rounded-full bg-[#e8520a] hover:bg-[#c4400a] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider font-display transition"
          >
            <span>Gérer les tickets</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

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

      {/* Dynamic details section */}
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        {/* Recent Inscriptions */}
        <section className="bg-white rounded-[2rem] p-8 border border-black/[.06] shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-black/[.06] pb-4">
            <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
              Inscriptions récentes
            </h3>
            <Link
              href="/admin/inscrits"
              className="text-xs font-semibold text-[#e8520a] hover:underline"
            >
              Tout afficher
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
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-black/[.04] hover:bg-[#f5f0e8]/20 transition"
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
        <section className="bg-white rounded-[2rem] p-8 border border-black/[.06] shadow-sm flex flex-col justify-between gap-6">
          <div className="border-b border-black/[.06] pb-4">
            <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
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
              <div className="h-2 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#e8520a]"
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
              <div className="h-2 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1b6b3a]"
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
              <div className="h-2 w-full bg-[#f5f0e8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5c5c5c]"
                  style={{ width: `${totalInscrits > 0 ? (ticketCounts.standard / totalInscrits) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#f5f0e8]/50 border border-black/[.04] text-[11px] text-[#5c5c5c] font-body">
            💡 <strong>Note de trésorerie :</strong> Les passes Pro (10 000 XOF) et VIP (25 000 XOF) contribuent à financer les déjeuners littéraires du festival.
          </div>
        </section>
      </div>
    </div>
  );
}
