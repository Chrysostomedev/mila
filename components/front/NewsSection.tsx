type NewsItem = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  featured?: boolean;
};

const news: NewsItem[] = [
  {
    slug: 'programme-mila-9',
    category: 'Programme',
    date: '18 mai 2026',
    title: 'Le programme complet de MILA #9 est disponible',
    excerpt: 'Panels, ateliers, lectures publiques et expositions — découvrez les 45+ événements prévus du 23 au 25 juillet à la Bibliothèque Hortense Aka-Anghui.',
    featured: true,
  },
  {
    slug: 'autrices-invitees',
    category: 'Invités',
    date: '10 mai 2026',
    title: '22 autrices confirmées pour cette édition',
    excerpt: 'Des voix venues du Sénégal, du Mali, du Cameroun, de RDC et d Europe pour célébrer la littérature africaine dans toute sa diversité.',
  },
  {
    slug: 'billetterie-ouverte',
    category: 'Billetterie',
    date: '2 mai 2026',
    title: 'La billetterie MILA #9 est officiellement ouverte',
    excerpt: 'Passes journée, week-end et professionnel disponibles. Les places pour les ateliers sont limitées — réservez dès maintenant.',
  },
];

export default function NewsSection() {
  const [featured, ...rest] = news;

  return (
    <section className="mt-16 bg-[#0D0D0D] rounded-sm overflow-hidden">
      {/* bande déco */}
      <div
        className="h-[5px] animate-stripe"
        style={{
          background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
          backgroundSize: '32px 5px',
        }}
      />

      <div className="p-8">
        {/* Header */}
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <p className="font-display text-[11px] font-semibold tracking-[.18em] uppercase text-[#E8520A]">
              Actualités
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-white">
              Dernières <span className="text-[#E8520A]">annonces</span>
            </h2>
          </div>
          
           <a href="/front/blog"
            className="font-display text-[11px] font-semibold tracking-[.1em] uppercase
              text-white/40 hover:text-[#E8520A] border-b border-white/10
              hover:border-[#E8520A]/40 pb-px transition-colors duration-300"
          >
            Toutes les actus →
          </a>
        </div>

        {/* Layout : featured + 2 secondaires */}
        <div className="grid gap-px bg-white/5 sm:grid-cols-3">

          {/* Article featured — prend 2 colonnes */}
          <article
            className="group relative sm:col-span-2 bg-[#0D0D0D] p-6 overflow-hidden
              hover:bg-[#111] transition-colors duration-300 cursor-pointer"
          >
            <div
              className="absolute top-0 left-0 h-[2px] w-0 bg-[#E8520A]
                group-hover:w-full transition-all duration-500 ease-out"
            />
            <div className="flex items-center gap-3 mb-4">
              <span
                className="font-display text-[10px] font-semibold tracking-[.14em] uppercase
                  px-2 py-1 bg-[#E8520A] text-white rounded-[2px]"
              >
                {featured.category}
              </span>
              <span className="text-xs italic text-white/30">{featured.date}</span>
            </div>
            <h3
              className="font-display text-xl font-bold uppercase leading-tight text-white
                group-hover:text-[#E8520A] transition-colors duration-300"
            >
              {featured.title}
            </h3>
            <p className="mt-3 text-sm italic leading-relaxed text-white/55
              group-hover:text-white/75 transition-colors duration-300">
              {featured.excerpt}
            </p>
            
             <a href={`/front/blog/${featured.slug}`}
              className="mt-5 inline-flex items-center gap-2 font-display text-[11px]
                font-semibold tracking-[.12em] uppercase text-[#E8520A]
                border-b border-[#E8520A]/30 hover:border-[#E8520A] pb-px transition-colors"
            >
              Lire l&apos;article →
            </a>
          </article>

          {/* 2 articles secondaires empilés */}
          <div className="flex flex-col gap-px bg-white/5">
            {rest.map((item) => (
              <article
                key={item.slug}
                className="group relative flex-1 bg-[#0D0D0D] p-5 overflow-hidden
                  hover:bg-[#111] transition-colors duration-300 cursor-pointer"
              >
                <div
                  className="absolute top-0 left-0 h-[2px] w-0 bg-[#E8520A]
                    group-hover:w-full transition-all duration-500 ease-out"
                />
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="font-display text-[10px] font-semibold tracking-[.12em] uppercase
                      px-2 py-0.5 border border-[#E8520A]/30 text-[#E8520A]/70
                      group-hover:border-[#E8520A]/60 group-hover:text-[#E8520A]
                      transition-colors duration-300 rounded-[2px]"
                  >
                    {item.category}
                  </span>
                  <span className="text-[11px] italic text-white/25">{item.date}</span>
                </div>
                <h3
                  className="font-display text-sm font-bold uppercase leading-snug text-white/85
                    group-hover:text-white transition-colors duration-300"
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-xs italic leading-relaxed text-white/40
                  group-hover:text-white/60 transition-colors duration-300 line-clamp-2">
                  {item.excerpt}
                </p>
                
                  <a href={`/front/blog/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1 font-display text-[10px]
                    font-semibold tracking-[.12em] uppercase text-[#E8520A]/60
                    group-hover:text-[#E8520A] transition-colors duration-300"
                >
                  Lire →
                </a>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}