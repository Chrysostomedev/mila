"use client";

import Image from 'next/image';
import { mockPartenaires } from '../../../lib/data/mockData';
import { Sparkles, Mail, ShieldCheck, Heart } from 'lucide-react';

export default function PartenairesPage() {
  // Sort partners by tier
  const tiers = {
    Platine: mockPartenaires.filter((p) => p.type === 'Platine'),
    Or: mockPartenaires.filter((p) => p.type === 'Or'),
    Argent: mockPartenaires.filter((p) => p.type === 'Argent'),
    Média: mockPartenaires.filter((p) => p.type === 'Média'),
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
              {tiers.Platine.map((p) => (
                <div 
                  key={p.id}
                  className="bg-white border-2 border-black rounded-[2rem] p-8 shadow-[8px_8px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 grid sm:grid-cols-[1fr_2fr] gap-6 items-center"
                >
                  <div className="relative h-28 w-full bg-[#f5f0e8] border border-black/[.08] rounded-xl overflow-hidden p-4 flex items-center justify-center">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="badge-honneur badge-orange text-[9px] uppercase">Platine</span>
                    <h3 className="font-display font-bold uppercase tracking-wide text-md text-[#0d0d0d]">{p.name}</h3>
                    <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">{p.description}</p>
                  </div>
                </div>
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
              {tiers.Or.map((p) => (
                <div 
                  key={p.id}
                  className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="relative h-20 w-full bg-[#f5f0e8] border border-black/[.08] rounded-xl overflow-hidden p-2 flex items-center justify-center">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="badge-honneur badge-green text-[9px] uppercase">Sponsor Or</span>
                    <h3 className="font-display font-bold uppercase tracking-wide text-sm text-[#0d0d0d]">{p.name}</h3>
                    <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">{p.description}</p>
                  </div>
                </div>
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
              {[...tiers.Média, ...tiers.Argent].map((p) => (
                <div 
                  key={p.id}
                  className="bg-white border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 flex flex-col justify-between space-y-3"
                >
                  <div className="relative h-16 w-full bg-[#f5f0e8] border border-black/[.08] rounded-lg overflow-hidden p-2 flex items-center justify-center">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      fill
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="badge-honneur badge-black text-[9px] uppercase">{p.type}</span>
                    <h3 className="font-display font-bold uppercase text-xs text-[#0d0d0d]">{p.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* CTA Box */}
      <section className="bg-[#ede7da] border-4 border-black rounded-[2.5rem] p-8 sm:p-12 shadow-[10px_10px_0px_0px_#0d0d0d] text-center max-w-3xl mx-auto space-y-6">
        <Mail className="w-10 h-10 text-[#e8520a] mx-auto" />
        <h3 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
          Devenir partenaire du MILA
        </h3>
        <p className="text-sm text-[#5c5c5c] font-body max-w-xl mx-auto leading-relaxed">
          Associez votre image à l&apos;un des événements littéraires et artistiques majeurs de l&apos;Afrique de l&apos;Ouest. Bénéficiez d&apos;une visibilité exceptionnelle auprès d&apos;un public de passionnés.
        </p>
        <div>
          <a
            href="mailto:partenaires@mila.example"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-black text-white hover:bg-[#e8520a] text-xs font-bold uppercase tracking-wider font-display rounded-xl transition shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)]"
          >
            <span>Nous contacter par email</span>
          </a>
        </div>
      </section>
    </div>
  );
}
