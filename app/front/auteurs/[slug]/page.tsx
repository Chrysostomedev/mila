"use client";

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Globe, Bookmark, Calendar, MapPin, ExternalLink, Sparkles } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getAuteurBySlug } from '@/lib/services/auteurs';
import { getLivresByAuteur, getAllLivres } from '@/lib/services/livres';
import { getAllActivites } from '@/lib/services/programme';
import type { Auteur, Livre, Activite } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';

interface PageProps { params: Promise<{ slug: string }> }

function fmtHeure(ts: Timestamp) {
  return ts?.toDate?.()?.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) ?? '—';
}
function fmtJour(ts: Timestamp) {
  return ts?.toDate?.()?.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) ?? '—';
}

export default function AuteurDetailsPage({ params }: PageProps) {
  const { slug } = use(params);

  const [auteur,   setAuteur]   = useState<Auteur | null | undefined>(undefined);
  const [livres,   setLivres]   = useState<Livre[]>([]);
  const [sessions, setSessions] = useState<Activite[]>([]);

  useEffect(() => {
    getAuteurBySlug(slug).then(async a => {
      if (!a) { setAuteur(null); return; }
      setAuteur(a);

      // Livres : d'abord par auteur_id, sinon par nom dans tous les livres
      const byId = await getLivresByAuteur(a.id);
      if (byId.length > 0) {
        setLivres(byId);
      } else {
        const tous = await getAllLivres();
        setLivres(tous.filter(l => l.auteur_nom.toLowerCase().includes(a.nom.toLowerCase())));
      }

      // Activités : celles qui mentionnent cet auteur dans intervenants_noms
      const actvs = await getAllActivites();
      setSessions(actvs.filter(ac =>
        ac.publie &&
        ac.intervenants_noms.some(n => n.toLowerCase().includes(a.nom.toLowerCase()))
      ));
    }).catch(console.error);
  }, [slug]);

  if (auteur === undefined) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10 h-10 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (auteur === null) notFound();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-12">
      {/* Retour */}
      <Link href="/front/auteurs"
        className="inline-flex items-center gap-2 group px-5 py-2.5 bg-white border-2 border-black rounded-xl text-xs font-bold uppercase tracking-wider font-display shadow-[4px_4px_0px_0px_#0d0d0d] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
        <ArrowLeft className="w-4 h-4 text-[#e8520a] group-hover:-translate-x-1 transition-transform" />
        <span>Retour aux auteurs</span>
      </Link>

      {/* Hero */}
      <section className="grid lg:grid-cols-[1.2fr_2fr] border-4 border-black rounded-[2.5rem] bg-white overflow-hidden shadow-[12px_12px_0px_0px_#0d0d0d]">
        {/* Photo side */}
        <div className="bg-[#e8520a] p-10 flex flex-col justify-between items-center text-white border-b-4 lg:border-b-0 lg:border-r-4 border-black relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <span className="badge-honneur badge-black text-xs relative z-10 self-start">Portrait d&apos;Auteur</span>
          <div className="relative w-64 h-64 my-8 rounded-full border-4 border-black bg-[#ede7da] overflow-hidden shadow-[6px_6px_0px_0px_#0d0d0d] z-10">
            {auteur.photo_url ? (
              <img src={auteur.photo_url} alt={`${auteur.prenom} ${auteur.nom}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl font-black text-[#e8520a] bg-white">
                {auteur.nom[0]}
              </div>
            )}
          </div>
          <div className="text-center z-10 space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#f5f0e8]/80">
              {auteur.genre_litteraire.join(' / ')}
            </span>
            <div className="flex items-center justify-center gap-1.5 font-display text-sm font-bold uppercase tracking-wide">
              <Globe className="w-4 h-4 text-[#c8940a]" />
              <span>{auteur.pays_id}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="p-8 sm:p-12 space-y-8 flex flex-col justify-center">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
              {auteur.prenom} {auteur.nom}
            </h1>
            <div className="w-20 h-2 bg-[#1b6b3a]" />
          </div>
          <div className="space-y-6">
            <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#e8520a]">Biographie</h3>
            <p className="text-base text-[#292929] font-body leading-relaxed max-w-3xl">{auteur.biographie}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 bg-[#f5f0e8] p-6 border-2 border-black rounded-2xl">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c]">Genre Littéraire</span>
              <span className="block font-display font-bold uppercase text-sm">{auteur.genre_litteraire.join(', ')}</span>
            </div>
            {auteur.oeuvres[0] && (
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c]">Ouvrage Présenté</span>
                <span className="block font-display font-bold uppercase text-sm text-[#e8520a]">{auteur.oeuvres[0]}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Livres + Sessions */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Livres */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b-2 border-black pb-3">
            <Bookmark className="w-5 h-5 text-[#e8520a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">Ses Livres au Salon</h2>
          </div>
          {livres.length > 0 ? (
            <div className="space-y-6">
              {livres.map(livre => (
                <div key={livre.id}
                  className="bg-white border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#0d0d0d] flex gap-6 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300">
                  <div className="relative w-24 h-36 border-2 border-black rounded-xl overflow-hidden shrink-0 bg-[#ede7da]">
                    <img src={livre.couverture_url} alt={livre.titre} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div className="space-y-2">
                      <span className="badge-honneur badge-green text-[9px]">{livre.genre}</span>
                      <h3 className="text-lg font-bold font-display uppercase leading-tight">{livre.titre}</h3>
                      <p className="text-xs text-[#5c5c5c] font-body line-clamp-2">{livre.description}</p>
                    </div>
                    <div className="text-sm font-bold text-[#e8520a] font-mono pt-2">{livre.editeur} · {livre.annee}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 border-2 border-dashed border-black/[.1] rounded-3xl text-center space-y-2">
              <p className="text-sm font-medium text-[#5c5c5c] font-body">Aucun livre répertorié pour le moment.</p>
              <p className="text-[10px] text-[#a8a8a8] font-mono">Consultez l&apos;Espace Librairie du salon sur place.</p>
            </div>
          )}
        </section>

        {/* Sessions */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b-2 border-black pb-3">
            <Calendar className="w-5 h-5 text-[#1b6b3a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">Agenda MILA 2026</h2>
          </div>
          {sessions.length > 0 ? (
            <div className="space-y-6">
              {sessions.map(sess => (
                <div key={sess.id}
                  className="bg-white border-2 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#0d0d0d] space-y-4 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#e8520a]">
                      {fmtHeure(sess.date_debut)} – {fmtHeure(sess.date_fin)}
                    </span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 border border-black rounded bg-[#f5f0e8] font-bold">
                      {fmtJour(sess.date_debut)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-md font-bold font-display uppercase tracking-wide">{sess.titre}</h3>
                    <p className="text-xs text-[#5c5c5c] font-body mt-1 leading-relaxed">{sess.description}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[#1b6b3a]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{sess.lieu}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 border-2 border-dashed border-black/[.1] rounded-3xl text-center space-y-2">
              <p className="text-sm font-medium text-[#5c5c5c] font-body">Aucune intervention programmée pour le moment.</p>
            </div>
          )}
        </section>
      </div>

      {/* Bannière Gabon si auteur gabonais */}
      {auteur.pays_id === 'GA' && (
        <section className="bg-[#1b6b3a] text-white p-8 sm:p-10 rounded-[2rem] border-2 border-black shadow-[8px_8px_0px_0px_#0d0d0d] space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#c8940a]" />
            <h3 className="font-display font-bold uppercase tracking-wider text-sm">Le Gabon à l&apos;Honneur</h3>
          </div>
          <div className="space-y-4 max-w-3xl">
            <h4 className="text-2xl sm:text-3xl font-black font-display uppercase leading-tight">
              Découvrez la richesse culturelle de la délégation gabonaise
            </h4>
            <p className="text-sm text-[#f5f0e8]/90 font-body leading-relaxed">
              Le Meeting International du Livre de cette année célèbre la vibrante production littéraire et artistique du Gabon.
            </p>
            <Link href="/front/pays-invites"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0d0d0d] hover:bg-[#e8520a] text-white text-xs font-bold uppercase tracking-wider font-display rounded-xl transition">
              <span>Visiter la page Hommage</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}