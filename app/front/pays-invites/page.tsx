"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { mockAuteurs, mockSessions, Session, Auteur } from '../../../lib/data/mockData';
import { Sparkles, ArrowRight, BookOpen, Calendar, MapPin, Feather } from 'lucide-react';
import { PaysInviteConfig } from '../../admin/pays-invites/page';

export default function PaysInvitesPage() {
  const [config, setConfig] = useState<PaysInviteConfig>({
    countryName: 'Gabon',
    theme: 'MILA #9',
    description: "Cette année, le festival met en lumière la richesse culturelle, la tradition orale et le dynamisme littéraire de la République Gabonaise. Une opportunité unique de découvrir ses plumes majeures et de célébrer les passerelles culturelles entre Libreville et Abidjan.",
    flagGreen: '#318B48',
    flagYellow: '#FCD116',
    flagBlue: '#3A75C4',
    historyText: "La littérature gabonaise est l'une des plus singulières d'Afrique centrale. Nourrie d'une riche tradition orale issue des contes Fang, Punu ou Nzebi, elle s'est développée au XXe siècle à travers la poésie et le théâtre d'engagement social. Des pionniers comme Georges Damas Aleka aux romanciers contemporains, les écrivains gabonais interrogent l'exil, la mémoire coloniale, les dynamiques urbaines et l'émancipation. MILA #9 célèbre ce patrimoine vivant à travers des tables rondes inédites.",
    bulletPoints: [
      "Deux romancières majeures de la diaspora en vedette.",
      "Un concert de clôture aux sonorités traditionnelles du Gabon.",
      "Une exposition d'art plastique contemporain gabonais."
    ]
  });

  const [auteurs, setAuteurs] = useState<Auteur[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedConfig = localStorage.getItem('mila_admin_pays_invite');
      if (storedConfig) {
        setConfig(JSON.parse(storedConfig));
      }

      // Load authors & sessions
      const storedSessions = localStorage.getItem('mila_admin_sessions');
      setAuteurs(mockAuteurs);
      if (storedSessions) {
        setSessions(JSON.parse(storedSessions));
      } else {
        setSessions(mockSessions);
      }
    }
  }, []);

  const targetCountry = config.countryName;

  // Find authors from the target country
  const countryAuteurs = auteurs.filter((a) => a.country.toLowerCase() === targetCountry.toLowerCase());

  // Find country-specific sessions
  const countrySessions = sessions.filter((s) => {
    const countryAuteurNames = countryAuteurs.map(a => a.name.toLowerCase());
    return s.speakers.some(sp => 
      sp.toLowerCase().includes(targetCountry.toLowerCase()) || 
      countryAuteurNames.some(name => sp.toLowerCase().includes(name))
    ) || s.title.toLowerCase().includes(targetCountry.toLowerCase());
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Homage Banner */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#0d0d0d] text-white p-8 sm:p-16 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_#e8520a] relative overflow-hidden group"
      >
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e8520a_1px,transparent_1px)] [background-size:24px_24px] group-hover:scale-105 transition-transform duration-700" />
        
        <div className="relative z-10 grid lg:grid-cols-[2fr_1.2fr] gap-12 items-center">
          <div className="space-y-6">
            <span className="badge-honneur badge-orange text-xs">Invité d'Honneur</span>
            <h1 className="text-4xl sm:text-6xl font-black font-display uppercase tracking-tight leading-none text-white">
              Le {config.countryName} à l'Honneur <br />
              <span className="text-[#e8520a]">{config.theme}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#f5f0e8]/90 font-body leading-relaxed max-w-2xl">
              {config.description}
            </p>
          </div>

          {/* Graphical Flag Element */}
          <motion.div 
            whileHover={{ rotate: 0, scale: 1.05 }}
            className="hidden lg:flex flex-col gap-4 border-4 border-black p-6 rounded-2xl bg-white text-black shadow-[6px_6px_0px_0px_#e8520a] transform rotate-3 w-72 transition-all duration-300 mx-auto"
          >
            <div className="h-32 rounded-lg overflow-hidden border border-black/[.08] flex flex-col relative bg-[#ede7da]">
              {config.flagImage ? (
                <Image src={config.flagImage} alt={`Drapeau ${config.countryName}`} fill className="object-cover" />
              ) : (
                <>
                  <div className="flex-grow" style={{ backgroundColor: config.flagGreen || '#318B48' }} />
                  <div className="flex-grow" style={{ backgroundColor: config.flagYellow || '#FCD116' }} />
                  <div className="flex-grow" style={{ backgroundColor: config.flagBlue || '#3A75C4' }} />
                </>
              )}
            </div>
            <div className="text-center font-display font-black uppercase tracking-wider text-sm mt-2 text-[#0d0d0d]">
              Délégation {config.countryName}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* History and Context */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-[#e8520a]" />
            <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
              Un Pont Littéraire Équatorial — {config.countryName}
            </h2>
          </div>
          <div className="font-body text-sm text-[#5c5c5c] leading-relaxed space-y-4">
            {config.historyText.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="bg-[#ede7da] border-2 border-black p-8 rounded-[2rem] shadow-[6px_6px_0px_0px_#0d0d0d] space-y-4">
          <h3 className="font-display font-bold uppercase tracking-wide text-lg text-black">
            L&apos;affiche Hommage {config.countryName}
          </h3>
          <ul className="space-y-3 text-xs font-body text-[#5c5c5c]">
            {config.bulletPoints.map((point, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-[#1b6b3a] font-bold">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guest Authors */}
      <section className="space-y-8">
        <h2 className="text-3xl font-black font-display uppercase tracking-widest border-b-2 border-black pb-3">
          Les Plumes de la délégation : {config.countryName}
        </h2>
        {countryAuteurs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {countryAuteurs.map((auteur, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={auteur.id}
                className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_#0d0d0d] transition-all duration-300 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full border-2 border-black bg-[#ede7da] overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src={auteur.avatar}
                        alt={auteur.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display font-black uppercase tracking-wide text-lg text-[#0d0d0d]">
                        {auteur.name}
                      </h3>
                      <span className="badge-honneur badge-green text-[9px] mt-1 inline-block">{auteur.country}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">{auteur.bio}</p>
                </div>

                <div className="pt-4 border-t border-black/[.05] flex items-center justify-between">
                  <div className="text-[10px] font-mono text-[#5c5c5c]">
                    Ouvrage : <span className="italic font-bold text-black">{auteur.featuredBook}</span>
                  </div>
                  <Link 
                    href={`/front/auteurs/${auteur.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-black font-display uppercase tracking-wide text-[#e8520a] hover:text-[#c4400a] transition"
                  >
                    <span>Portrait complet</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-8 border-2 border-dashed border-black/[.1] rounded-3xl text-center">
            <p className="text-sm font-medium text-[#5c5c5c] font-body">
              Aucun auteur de la délégation {config.countryName} n'est actuellement répertorié.
            </p>
          </div>
        )}
      </section>

      {/* Country Sessions */}
      <section className="space-y-8">
        <h2 className="text-3xl font-black font-display uppercase tracking-widest border-b-2 border-black pb-3">
          Événements Spéciaux : {config.countryName}
        </h2>
        {countrySessions.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {countrySessions.map((sess, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={sess.id}
                className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#e8520a] hover:translate-x-1 hover:translate-y-1 hover:shadow-[0px_0px_0px_0px_#e8520a] transition-all duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#e8520a]">{sess.time}</span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 border-2 border-black rounded-lg bg-[#f5f0e8] font-bold text-[#0d0d0d]">
                    Jour {sess.day}
                  </span>
                </div>
                <div>
                  <h3 className="text-md font-black font-display uppercase tracking-wide text-[#0d0d0d]">{sess.title}</h3>
                  <p className="text-xs text-[#5c5c5c] font-body mt-2 leading-relaxed">{sess.description}</p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#1b6b3a] bg-[#1b6b3a]/10 w-fit px-2 py-1 rounded-md">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Lieu : {sess.location}</span>
                </div>
              </motion.div>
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

