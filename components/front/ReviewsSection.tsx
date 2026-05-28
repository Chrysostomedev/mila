type Review = {
  quote: string;
  author: string;
  role: string;
  edition: number;
};

const reviews: Review[] = [
  {
    quote: "Une expérience qui dépasse les mots — les rencontres avec les autrices ont transformé ma vision de la littérature africaine contemporaine.",
    author: "Aminata Koné",
    role: "Enseignante, Abidjan",
    edition: 8,
  },
  {
    quote: "MILA #8 m'a ouvert des portes insoupçonnées. Les ateliers d'écriture étaient d'une intensité rare.",
    author: "Jean-Pierre Bah",
    role: "Étudiant en lettres, Conakry",
    edition: 8,
  },
  {
    quote: "Le carrefour littéraire le plus vivant d'Afrique de l'Ouest. On repart avec des livres plein les bras et l'âme pleine d'idées.",
    author: "Fatou Diallo",
    role: "Libraire, Dakar",
    edition: 7,
  },
  {
    quote: "Les lectures publiques au crépuscule dans la bibliothèque… un souvenir gravé pour toujours.",
    author: "Moussa Traoré",
    role: "Journaliste culturel, Bamako",
    edition: 7,
  },
];

export default function ReviewsSection() {
  return (
    <section className="mt-16 bg-[#0D0D0D] rounded-sm overflow-hidden p-8">
      {/* Header */}
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-[#E8520A]">
            Avis &amp; Éditions précédentes
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-white">
            Ils y étaient.{' '}
            <span className="text-[#E8520A]">Ils en parlent.</span>
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#C8940A" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          ))}
          <span className="ml-2 font-display text-[11px] font-semibold tracking-[.1em] uppercase text-white/40">
            4.9 / 5
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-px bg-white/5 sm:grid-cols-2">
        {reviews.map((r, i) => (
          <blockquote
            key={i}
            className="group relative bg-[#0D0D0D] p-6 overflow-hidden
              hover:bg-[#111] transition-colors duration-300 cursor-default"
          >
            {/* accent top */}
            <div
              className="absolute top-0 left-0 h-[2px] w-0 bg-[#E8520A]
                group-hover:w-full transition-all duration-500 ease-out"
            />

            {/* guillemets décoratifs */}
            <span
              className="absolute top-3 right-4 font-display text-6xl font-bold
                text-white/5 group-hover:text-[#E8520A]/10 transition-colors duration-300
                select-none leading-none"
              aria-hidden="true"
            >
              "
            </span>

            <p className="relative text-sm italic leading-relaxed text-white/70
              group-hover:text-white/90 transition-colors duration-300">
              &ldquo;{r.quote}&rdquo;
            </p>

            <footer className="mt-5 flex items-center justify-between">
              <div>
                <p className="font-display text-[11px] font-semibold tracking-[.08em] uppercase text-white/80">
                  {r.author}
                </p>
                <p className="mt-0.5 text-xs italic text-white/35">{r.role}</p>
              </div>
              <span
                className="font-display text-[10px] font-semibold tracking-[.12em] uppercase
                  px-2 py-1 border border-[#E8520A]/30 text-[#E8520A]/60
                  group-hover:border-[#E8520A]/60 group-hover:text-[#E8520A]
                  transition-colors duration-300 rounded-[2px]"
              >
                MILA #{r.edition}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-6 flex justify-center">
        
          <a href="/front/programme"
          className="font-display text-[11px] font-semibold tracking-[.18em] uppercase
            text-white/40 hover:text-[#E8520A] transition-colors duration-300
            border-b border-white/10 hover:border-[#E8520A]/40 pb-px"
        >
          Voir les faits marquants des éditions précédentes →
        </a>
      </div>
    </section>
  );
}