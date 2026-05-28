"use client";

import Button from '@/components/front/form/button';
import { useState } from 'react';
import { getStoredRegistrations, saveRegistrations, Registration } from '../../../lib/data/mockData';
import { CheckCircle2, ShieldCheck, Mail, User } from 'lucide-react';

type TicketType = 'standard' | 'pro' | 'vip';

const tickets: { id: TicketType; label: string; desc: string; price: string; color: string }[] = [
  { id: 'standard', label: 'Pass Standard',        desc: 'Accès libre aux expositions et dédicaces',             price: 'Gratuit',     color: '#5C5C5C' },
  { id: 'pro',      label: 'Pass Professionnel',    desc: 'Accès aux tables rondes et déjeuners pro',             price: '10 000 XOF',  color: '#1B6B3A' },
  { id: 'vip',      label: 'Pass Privilège VIP',    desc: 'Cocktail d\'ouverture + Espace réservé + Sac cadeau',  price: '25 000 XOF',  color: '#E8520A' },
];

export default function InscriptionPage() {
  const [name,   setName]   = useState('');
  const [email,  setEmail]  = useState('');
  const [ticket, setTicket] = useState<TicketType>('standard');
  const [sent,   setSent]   = useState(false);
  const [error,  setError]  = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim()) {
      setError('Veuillez remplir tous les champs.');
      return;
    }

    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      name,
      email,
      ticket,
      status: 'validé',
      date: new Date().toISOString().split('T')[0],
    };

    const stored = getStoredRegistrations();
    saveRegistrations([...stored, newReg]);
    setSent(true);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setTicket('standard');
    setSent(false);
    setError('');
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 space-y-12">

      {/* ── Titre ── */}
      <div className="text-center space-y-4">
        <span className="badge-honneur badge-orange">Réservation de Badges</span>
        <h1 className="font-display text-4xl font-bold uppercase tracking-wider text-[#0D0D0D] title-bar flex justify-center">
          S'inscrire au MILA #9
        </h1>
        <p className="text-sm text-[#5C5C5C] max-w-xl mx-auto leading-relaxed">
          Choisissez votre formule de participation et générez votre invitation officielle pour le festival à Abidjan.
        </p>
      </div>

      <div className="grid md:grid-cols-[1.3fr_0.9fr] gap-8 items-start">

        {/* ── Formulaire ── */}
        <section className="bg-white rounded-sm border border-black/[.06] shadow-sm overflow-hidden">
          {/* bande déco */}
          <div
            className="h-[3px]"
            style={{ background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)' }}
          />

          <div className="p-8">
            {!sent ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">

                {/* Nom */}
                <div className="space-y-1.5">
                  <label className="font-display text-[11px] font-semibold tracking-[.15em] uppercase text-[#5C5C5C] block">
                    Nom &amp; Prénoms
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8A8A8]" />
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex : Koffi Kouassi Franck"
                      className="w-full pl-11 pr-4 py-3 text-sm border border-black/[.08] bg-[#F5F0E8]/50
                        focus:bg-white outline-none transition focus:border-[#E8520A]
                        focus:ring-2 focus:ring-[#E8520A]/20 rounded-[2px]"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="font-display text-[11px] font-semibold tracking-[.15em] uppercase text-[#5C5C5C] block">
                    Adresse Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8A8A8]" />
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ex : franck.koffi@example.com"
                      className="w-full pl-11 pr-4 py-3 text-sm border border-black/[.08] bg-[#F5F0E8]/50
                        focus:bg-white outline-none transition focus:border-[#E8520A]
                        focus:ring-2 focus:ring-[#E8520A]/20 rounded-[2px]"
                    />
                  </div>
                </div>

                {/* Sélection ticket */}
                <div className="space-y-2">
                  <label className="font-display text-[11px] font-semibold tracking-[.15em] uppercase text-[#5C5C5C] block">
                    Votre formule
                  </label>
                  <div className="grid gap-2">
                    {tickets.map((tk) => (
                      <label
                        key={tk.id}
                        className={`flex items-center justify-between p-4 border cursor-pointer
                          transition-all duration-200 rounded-[2px]
                          ${ticket === tk.id
                            ? 'border-[#E8520A] bg-[#E8520A]/5'
                            : 'border-black/[.08] bg-white hover:bg-[#F5F0E8]/40'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="ticket"
                            value={tk.id}
                            checked={ticket === tk.id}
                            onChange={() => setTicket(tk.id)}
                            className="accent-[#E8520A]"
                          />
                          <div>
                            <span className="font-display text-sm font-bold uppercase tracking-wide block text-[#0D0D0D]">
                              {tk.label}
                            </span>
                            <span className="text-xs text-[#5C5C5C] block mt-0.5">{tk.desc}</span>
                          </div>
                        </div>
                        <span className="font-display text-xs font-bold whitespace-nowrap ml-4" style={{ color: tk.color }}>
                          {tk.price}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Erreur */}
                {error && (
                  <p className="text-xs text-[#E8520A] font-semibold">{error}</p>
                )}

                {/* Bouton submit natif — pas de composant Button pour éviter le conflit de types */}
               <Button type="submit" className="w-full">
  Valider ma demande d'accès →
</Button>
              </form>
            ) : (
              /* ── Confirmation ── */
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1B6B3A]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9 text-[#1B6B3A]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0D0D0D]">
                    Inscription validée !
                  </h3>
                  <p className="text-sm text-[#5C5C5C] max-w-sm mx-auto leading-relaxed">
                    Merci <strong>{name}</strong>. Votre pass{' '}
                    <strong className="text-[#E8520A]">{ticket.toUpperCase()}</strong>{' '}
                    a été enregistré avec succès.
                  </p>
                </div>
                <div className="p-4 bg-[#F5F0E8] border border-black/[.06] rounded-[2px] text-xs text-[#5C5C5C] max-w-xs mx-auto leading-relaxed">
                  Un e-mail de confirmation avec votre code d'accès a été envoyé à{' '}
                  <span className="font-semibold text-[#0D0D0D] underline">{email}</span>.
                </div>
             <Button
  variant="outline"
  onClick={handleReset}
>
  Inscrire une autre personne
</Button>
              </div>
            )}
          </div>
        </section>

        {/* ── Sidebar ── */}
        <aside className="space-y-4">

          {/* Détails pratiques */}
          <div className="bg-[#0D0D0D] text-[#F5F0E8] rounded-sm overflow-hidden">
            <div
              className="h-[3px]"
              style={{ background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)' }}
            />
            <div className="p-6 space-y-4">
              <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-[#E8520A]">
                Détails Pratiques
              </p>
              <div className="space-y-4 text-xs text-[#A8A8A8] leading-relaxed">
                <div>
                  <p className="font-display text-[11px] font-semibold tracking-[.1em] uppercase text-white mb-1">Où ?</p>
                  <p>Bibliothèque Hortense Aka-Anghui, Port-Bouët, Abidjan (RCI)</p>
                </div>
                <div>
                  <p className="font-display text-[11px] font-semibold tracking-[.1em] uppercase text-white mb-1">Quand ?</p>
                  <p>Du 23 au 25 Juillet 2026 — 08h00 à 18h30</p>
                </div>
                <div>
                  <p className="font-display text-[11px] font-semibold tracking-[.1em] uppercase text-white mb-1">Pays à l'honneur</p>
                  <p>Le Gabon — Célébration littéraire équatoriale</p>
                </div>
              </div>
            </div>
          </div>

          {/* Badge sécurisé */}
          <div className="bg-white border border-black/[.06] rounded-sm p-6 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1B6B3A] shrink-0" />
              <p className="font-display text-[11px] font-semibold tracking-[.12em] uppercase text-[#0D0D0D]">
                Badge sécurisé
              </p>
            </div>
            <p className="text-xs text-[#5C5C5C] leading-relaxed">
              Toutes les invitations comportent un QR code nominatif scanné aux entrées du salon.
              Veillez à l'imprimer ou à le présenter sur smartphone.
            </p>
          </div>

          {/* Recap ticket sélectionné */}
          <div className="bg-[#E8520A] rounded-sm p-6 space-y-2">
            <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-white/70">
              Formule sélectionnée
            </p>
            <p className="font-display text-xl font-bold uppercase text-white">
              {tickets.find(t => t.id === ticket)?.label}
            </p>
            <p className="font-display text-sm font-bold text-white/80">
              {tickets.find(t => t.id === ticket)?.price}
            </p>
          </div>

        </aside>
      </div>
    </div>
  );
}