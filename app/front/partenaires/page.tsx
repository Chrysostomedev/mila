"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { mockPartenaires, Partenaire } from '../../../lib/data/mockData';
import { Sparkles, Mail, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PartenairesPage() {
  const [partenaires, setPartenaires] = useState<Partenaire[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_partenaires');
      if (stored) {
        setPartenaires(JSON.parse(stored));
      } else {
        setPartenaires(mockPartenaires);
      }
    }
  }, []);

  // Sort partners by tier
  const tiers = {
    Platine: partenaires.filter((p) => p.type === 'Platine'),
    Or: partenaires.filter((p) => p.type === 'Or'),
    Argent: partenaires.filter((p) => p.type === 'Argent'),
    Média: partenaires.filter((p) => p.type === 'Média'),
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-20">
      {/* Editorial Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="badge-honneur badge-orange text-xs">Alliances & Mécénat</span>
        <h1 className="text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
          Nos Partenaires
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body">
          Ils soutiennent la création littéraire et les arts associés. Découvrez les institutions et entreprises qui rendent le MILA possible.
        </p>
      </div>

      {/* Tier Sections */}
      <div className="space-y-16">
        {/* Tier Platine */}
        {tiers.Platine.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 border-b-4 border-black pb-3">
              <ShieldCheck className="w-8 h-8 text-[#e8520a]" />
              <h2 className="text-3xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
                Partenaires Institutionnels & Platine
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {tiers.Platine.map((p, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  key={p.id}
                  className="bg-[#0d0d0d] text-white border-2 border-black rounded-[2rem] p-8 shadow-[8px_8px_0px_0px_#e8520a] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#e8520a] transition-all duration-300 grid sm:grid-cols-[1fr_2fr] gap-6 items-center group"
                >
                  <div className="relative h-28 w-full bg-white border border-white/10 rounded-xl overflow-hidden p-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="badge-honneur badge-orange text-[9px] uppercase border border-[#e8520a]/30">Partenaire Platine</span>
                    <h3 className="font-display font-black uppercase tracking-wide text-lg text-white">{p.name}</h3>
                    <p className="text-xs text-[#f5f0e8]/70 font-body leading-relaxed">{p.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Tier Or */}
        {tiers.Or.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 border-b-2 border-black pb-3">
              <Sparkles className="w-6 h-6 text-[#c8940a]" />
              <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
                Partenaires Privés & Or
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {tiers.Or.map((p, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  key={p.id}
                  className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#c8940a] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#0d0d0d] transition-all duration-300 flex flex-col justify-between space-y-4 group"
                >
                  <div className="relative h-24 w-full bg-[#f5f0e8] border border-black/[.08] rounded-xl overflow-hidden p-3 flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="badge-honneur badge-green text-[9px] uppercase border border-[#1b6b3a]/30">Sponsor Or</span>
                    <h3 className="font-display font-black uppercase tracking-wide text-base text-[#0d0d0d]">{p.name}</h3>
                    <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">{p.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Tier Média & Argent */}
        {(tiers.Média.length > 0 || tiers.Argent.length > 0) && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 border-b-2 border-black pb-3">
              <Heart className="w-6 h-6 text-[#1b6b3a]" />
              <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
                Partenaires Médias & Réseau
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...tiers.Média, ...tiers.Argent].map((p, idx) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  key={p.id}
                  className="bg-white border-2 border-black rounded-[1.5rem] p-5 shadow-[4px_4px_0px_0px_#1b6b3a] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_#0d0d0d] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="relative h-20 w-full bg-[#f5f0e8] border border-black/[.08] rounded-xl overflow-hidden p-3 flex items-center justify-center">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="space-y-1.5 text-center">
                    <span className="inline-block px-2 py-0.5 bg-black/5 text-[#0d0d0d] text-[9px] font-bold uppercase tracking-wider rounded-md border border-black/10">{p.type}</span>
                    <h3 className="font-display font-black uppercase text-sm text-[#0d0d0d]">{p.name}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CTA Box */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#0d0d0d] border-4 border-black rounded-[2.5rem] p-8 sm:p-12 shadow-[10px_10px_0px_0px_#e8520a] text-center max-w-4xl mx-auto space-y-8 relative overflow-hidden group"
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e8520a_1px,transparent_1px)] [background-size:24px_24px] group-hover:scale-105 transition-transform duration-700" />
        
        <div className="relative z-10 space-y-6">
          <div className="w-16 h-16 bg-[#e8520a] rounded-2xl flex items-center justify-center mx-auto transform rotate-3 group-hover:rotate-12 transition-transform duration-300 shadow-[4px_4px_0px_0px_#f5f0e8]">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl sm:text-4xl font-black font-display uppercase tracking-wider text-white">
            Devenir partenaire du MILA
          </h3>
          <p className="text-base text-[#f5f0e8]/80 font-body max-w-xl mx-auto leading-relaxed">
            Associez votre image à l'un des événements littéraires et artistiques majeurs de l'Afrique de l'Ouest. Bénéficiez d'une visibilité exceptionnelle auprès d'un public de passionnés.
          </p>
          <div>
            <a
              href="mailto:partenaires@mila.ci"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#e8520a] text-white hover:bg-white hover:text-[#0d0d0d] text-sm font-black uppercase tracking-wider font-display rounded-xl transition-all duration-300 shadow-[4px_4px_0px_0px_#f5f0e8] hover:translate-y-1 hover:shadow-none"
            >
              <Mail className="w-4 h-4" />
              <span>Nous contacter par email</span>
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
