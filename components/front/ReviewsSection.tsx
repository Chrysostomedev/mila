"use client";

import { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

type Review = {
  quote: string;
  author: string;
  role: string;
  country: string;
  edition: number;
  rating: number;
  avatar: string; // initials
  avatarColor: string;
};

const reviews: Review[] = [
  {
    quote: "Une expérience qui dépasse les mots — les rencontres avec les autrices ont transformé ma vision de la littérature africaine contemporaine.",
    author: "Aminata Koné",
    role: "Enseignante",
    country: "Abidjan, Côte d'Ivoire",
    edition: 8,
    rating: 5,
    avatar: "AK",
    avatarColor: "#E8520A",
  },
  {
    quote: "MILA #8 m'a ouvert des portes insoupçonnées. Les ateliers d'écriture étaient d'une intensité rare. Je suis repartie avec une nouvelle vision de l'écriture africaine.",
    author: "Jean-Pierre Bah",
    role: "Étudiant en lettres",
    country: "Conakry, Guinée",
    edition: 8,
    rating: 5,
    avatar: "JB",
    avatarColor: "#1B6B3A",
  },
  {
    quote: "Le carrefour littéraire le plus vivant d'Afrique de l'Ouest. On repart avec des livres plein les bras et l'âme pleine d'idées et d'espoir.",
    author: "Fatou Diallo",
    role: "Libraire",
    country: "Dakar, Sénégal",
    edition: 7,
    rating: 5,
    avatar: "FD",
    avatarColor: "#C8940A",
  },
  {
    quote: "Les lectures publiques au crépuscule dans la bibliothèque… un souvenir gravé pour toujours. L'ambiance était magique, inoubliable.",
    author: "Moussa Traoré",
    role: "Journaliste culturel",
    country: "Bamako, Mali",
    edition: 7,
    rating: 5,
    avatar: "MT",
    avatarColor: "#E8520A",
  },
  {
    quote: "Le MILA, c'est la preuve que la littérature africaine est vivante, puissante et universelle. Chaque panel était une révélation.",
    author: "Adama Sy",
    role: "Éditeur",
    country: "Ouagadougou, Burkina Faso",
    edition: 6,
    rating: 5,
    avatar: "AS",
    avatarColor: "#1B6B3A",
  },
  {
    quote: "Trois jours intenses où j'ai rencontré des auteurs extraordinaires et découvert des livres qui ont changé ma façon de voir le monde.",
    author: "Élise Kouamé",
    role: "Doctorante en littérature",
    country: "Paris, France",
    edition: 8,
    rating: 5,
    avatar: "EK",
    avatarColor: "#C8940A",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < count ? 'fill-[#C8940A] text-[#C8940A]' : 'fill-transparent text-white/20'}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? reviews.length - 1 : a - 1));
  const next = () => setActive((a) => (a === reviews.length - 1 ? 0 : a + 1));
  const r = reviews[active];

  return (
    <section className="mt-20 overflow-hidden rounded-2xl border-2 border-[#0D0D0D] shadow-[6px_6px_0px_0px_#0D0D0D]">
      {/* Top stripe */}
      <div
        className="h-1.5"
        style={{
          background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
        }}
      />

      <div className="bg-[#0D0D0D]">
        {/* Header bar */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/[.06]">
          <div>
            <p className="font-display text-[10px] font-semibold tracking-[.2em] uppercase text-[#E8520A]">
              Avis & Témoignages
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
              Ils en parlent.{' '}
              <span className="text-[#E8520A]">Ils y étaient.</span>
            </h2>
          </div>
          {/* Global rating */}
          <div className="hidden sm:flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C8940A] text-[#C8940A]" />
              ))}
            </div>
            <span className="font-mono text-xs text-white/40">4.9 / 5 — 200+ avis</span>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_320px]">
          {/* Featured review (big) */}
          <div className="relative p-8 sm:p-12 border-r border-white/[.06] flex flex-col justify-between min-h-[280px]">
            {/* Decorative quote icon */}
            <Quote className="w-12 h-12 text-white/[.05] absolute top-8 right-8" />

            <div className="space-y-6">
              <StarRating count={r.rating} />
              <blockquote className="font-body text-lg sm:text-xl italic text-white/85 leading-relaxed max-w-2xl">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
            </div>

            <div className="flex items-center justify-between mt-8">
              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-white text-sm shrink-0 border-2 border-white/10"
                  style={{ background: r.avatarColor }}
                >
                  {r.avatar}
                </div>
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-white">
                    {r.author}
                  </p>
                  <p className="text-xs text-white/40 font-body italic mt-0.5">
                    {r.role} — {r.country}
                  </p>
                </div>
              </div>

              {/* Edition badge */}
              <span
                className="font-display text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm border text-[#E8520A] border-[#E8520A]/30 shrink-0"
              >
                MILA #{r.edition}
              </span>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/[.06]">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Témoignage précédent"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === active
                        ? 'w-6 h-2 bg-[#E8520A]'
                        : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Aller au témoignage ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
                aria-label="Témoignage suivant"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="font-mono text-[10px] text-white/30 ml-2">
                {active + 1} / {reviews.length}
              </span>
            </div>
          </div>

          {/* Sidebar: mini list of other reviews */}
          <div className="hidden md:flex flex-col divide-y divide-white/[.06]">
            {reviews.filter((_, i) => i !== active).slice(0, 3).map((rv, i) => (
              <button
                key={i}
                onClick={() => setActive(reviews.indexOf(rv))}
                className="group text-left p-5 hover:bg-white/[.03] transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center font-display font-black text-white text-[10px] shrink-0"
                    style={{ background: rv.avatarColor }}
                  >
                    {rv.avatar}
                  </div>
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-wide text-white/80 group-hover:text-white transition-colors">
                      {rv.author}
                    </p>
                    <p className="text-[9px] text-white/30 font-mono">{rv.country}</p>
                  </div>
                </div>
                <p className="font-body text-xs italic text-white/40 group-hover:text-white/60 transition-colors line-clamp-2 leading-relaxed">
                  &ldquo;{rv.quote}&rdquo;
                </p>
              </button>
            ))}

            {/* CTA */}
            <div className="p-5 mt-auto">
              <a
                href="/front/galerie"
                className="inline-flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-widest text-[#E8520A] hover:text-white transition-colors group"
              >
                Voir la galerie
                <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center px-8 py-6 border-t border-white/[.06]">
          <a
            href="/front/galerie"
            className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-white/40 hover:text-[#E8520A] transition-colors duration-300 border-b border-white/10 hover:border-[#E8520A]/40 pb-px"
          >
            Voir les faits marquants des éditions précédentes →
          </a>
        </div>
      </div>
    </section>
  );
}