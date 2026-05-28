"use client";

import Image from 'next/image';
import Link from 'next/link';
import { mockAuteurs, mockSessions } from '../../../lib/data/mockData';
import { Sparkles, ArrowRight, BookOpen, Calendar, MapPin, Feather } from 'lucide-react';

export default function PaysInvitesPage() {
  // Find gabonese authors
  const gabonAuteurs = mockAuteurs.filter((a) => a.country === 'Gabon');

  // Find gabonese sessions
  const gabonSessions = mockSessions.filter((s) => 
    s.speakers.some(sp => sp.includes('Gabon') || sp.includes('Bessora') || sp.includes('Charline Effah')) ||
    s.title.toLowerCase().includes('gabon')
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Homage Banner */}
      <section className="bg-[#1b6b3a] text-white p-8 sm:p-16 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_#0d0d0d] relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 grid lg:grid-cols-[2fr_1.2fr] gap-12 items-center">
          <div className="space-y-6">
            <span className="badge-honneur badge-black text-xs">Invité d&apos;Honneur</span>
            <h1 className="text-4xl sm:text-6xl font-black font-display uppercase tracking-tight leading-none">
              Le Gabon à l&apos;Honneur <br />
              <span className="text-[#c8940a]">MILA #9</span>
            </h1>
            <p className="text-base sm:text-lg text-[#f5f0e8]/90 font-body leading-relaxed max-w-2xl">
              Cette année, le festival met en lumière la richesse culturelle, la tradition orale et le dynamisme littéraire de la République Gabonaise. Une opportunité unique de découvrir ses plumes majeures et de célébrer les passerelles culturelles entre Libreville et Abidjan.
            </p>
          </div>

          {/* Graphical Gabon Flag Element */}
          <div className="hidden lg:flex flex-col gap-4 border-4 border-black p-6 rounded-2xl bg-white text-black shadow-[6px_6px_0px_0px_#0d0d0d] transform rotate-2">
            <div className="h-10 bg-[#318B48] rounded-t-md" /> {/* Green */}
            <div className="h-10 bg-[#FCD116]" /> {/* Yellow */}
            <div className="h-10 bg-[#3A75C4] rounded-b-md" /> {/* Blue */}
            <div className="text-center font-display font-bold uppercase tracking-wider text-xs mt-2">
              Délégation Culturelle Gabonaise
            </div>
          </div>
        </div>
      </section>

      {/* History and Context */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-[#e8520a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
              Un Pont Littéraire Équatorial
            </h2>
          </div>
          <div className="font-body text-sm text-[#5c5c5c] leading-relaxed space-y-4">
            <p>
              La littérature gabonaise est l&apos;une des plus singulières d&apos;Afrique centrale. Nourrie d&apos;une riche tradition orale issue des contes Fang, Punu ou Nzebi, elle s&apos;est développée au XXe siècle à travers la poésie et le théâtre d&apos;engagement social.
            </p>
            <p>
              Des pionniers comme Georges Damas Aleka aux romanciers contemporains, les écrivains gabonais interrogent l&apos;exil, la mémoire coloniale, les dynamiques urbaines et l&apos;émancipation. MILA #9 célèbre ce patrimoine vivant à travers des tables rondes inédites.
            </p>
          </div>
        </div>

        <div className="bg-[#ede7da] border-2 border-black p-8 rounded-[2rem] shadow-[6px_6px_0px_0px_#0d0d0d] space-y-4">
          <h3 className="font-display font-bold uppercase tracking-wide text-lg text-black">
            L&apos;affiche Hommage Gabon
          </h3>
          <ul className="space-y-3 text-xs font-body text-[#5c5c5c]">
            <li className="flex gap-2">
              <span className="text-[#1b6b3a] font-bold">✓</span>
              <span>Deux romancières majeures de la diaspora en vedette.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#1b6b3a] font-bold">✓</span>
              <span>Un concert de clôture aux sonorités traditionnelles du Gabon.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#1b6b3a] font-bold">✓</span>
              <span>Une exposition d&apos;art plastique contemporain gabonais.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Guest Authors */}
      <section className="space-y-8">
        <h2 className="text-3xl font-black font-display uppercase tracking-widest border-b-2 border-black pb-3">
          Les Plumes Gabonaises Invitées
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {gabonAuteurs.map((auteur) => (
            <div 
              key={auteur.id}
              className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full border-2 border-black bg-[#ede7da] overflow-hidden shrink-0">
                    <Image
                      src={auteur.avatar}
                      alt={auteur.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold uppercase tracking-wide text-lg text-[#0d0d0d]">
                      {auteur.name}
                    </h3>
                    <span className="badge-honneur badge-green text-[9px]">Gabon</span>
                  </div>
                </div>
                <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">{auteur.bio}</p>
              </div>

              <div className="pt-4 border-t border-black/[.05] flex items-center justify-between">
                <div className="text-[10px] font-mono text-[#5c5c5c]">
                  Ouvrage : <span className="italic font-semibold text-black">{auteur.featuredBook}</span>
                </div>
                <Link 
                  href={`/front/auteurs/${auteur.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold font-display uppercase tracking-wide text-[#e8520a] hover:text-black transition"
                >
                  <span>Portrait complet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gabonese Sessions */}
      <section className="space-y-8">
        <h2 className="text-3xl font-black font-display uppercase tracking-widest border-b-2 border-black pb-3">
          Événements Spéciaux Gabon
        </h2>
        {gabonSessions.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {gabonSessions.map((sess) => (
              <div 
                key={sess.id}
                className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#e8520a]">{sess.time}</span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 border border-black rounded bg-[#f5f0e8] font-bold">
                    Jour {sess.day}
                  </span>
                </div>
                <div>
                  <h3 className="text-md font-bold font-display uppercase tracking-wide">{sess.title}</h3>
                  <p className="text-xs text-[#5c5c5c] font-body mt-1 leading-relaxed">{sess.description}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#1b6b3a]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Lieu : {sess.location}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 border-2 border-dashed border-black/[.1] rounded-3xl text-center">
            <p className="text-sm font-medium text-[#5c5c5c] font-body">Les horaires détaillés de la délégation seront bientôt communiqués.</p>
          </div>
        )}
      </section>
    </div>
  );
}
