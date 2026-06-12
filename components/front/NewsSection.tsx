import { CalendarDays, ArrowRight, Megaphone, Users2, Ticket } from 'lucide-react';
import Link from 'next/link';

type NewsItem = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  featured?: boolean;
  Icon: React.ElementType;
  accentColor: string;
};

const news: NewsItem[] = [
  {
    slug: 'programme-mila-9',
    category: 'Programme',
    date: '18 mai 2026',
    title: 'Le programme complet de MILA #9 est disponible',
    excerpt: 'Panels, ateliers, lectures publiques et expositions — découvrez les 45+ événements prévus du 23 au 25 juillet à la Bibliothèque Hortense Aka-Anghui.',
    featured: true,
    Icon: CalendarDays,
    accentColor: '#E8520A',
  },
  {
    slug: 'autrices-invitees',
    category: 'Invités',
    date: '10 mai 2026',
    title: '22 autrices confirmées pour cette édition',
    excerpt: 'Des voix venues du Sénégal, du Mali, du Cameroun, de RDC et d\'Europe pour célébrer la littérature africaine dans toute sa diversité.',
    Icon: Users2,
    accentColor: '#1B6B3A',
  },
  {
    slug: 'billetterie-ouverte',
    category: 'Billetterie',
    date: '2 mai 2026',
    title: 'La billetterie MILA #9 est officiellement ouverte',
    excerpt: 'Passes journée, week-end et professionnel disponibles. Les places pour les ateliers sont limitées — réservez dès maintenant.',
    Icon: Ticket,
    accentColor: '#C8940A',
  },
];

export default function NewsSection() {
  const [featured, ...rest] = news;

  return (
    <section className="mt-20 overflow-hidden rounded-2xl border-2 border-[#0D0D0D] shadow-[6px_6px_0px_0px_#0D0D0D]">
      {/* Stripe */}
      <div
        className="h-1.5"
        style={{
          background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
        }}
      />

      <div className="bg-[#0D0D0D]">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/[.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E8520A] flex items-center justify-center">
              <Megaphone className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-display text-[10px] font-semibold tracking-[.2em] uppercase text-[#E8520A]">
                Actualités
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
                Dernières <span className="text-[#E8520A]">Annonces</span>
              </h2>
            </div>
          </div>
          <Link
            href="/front/blog"
            className="hidden sm:inline-flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-[#E8520A] transition-colors group border border-white/10 hover:border-[#E8520A]/30 px-3 py-2 rounded-lg"
          >
            Toutes les actus
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[.06]">
          {/* Featured — 2 cols */}
          <article className="sm:col-span-2 group relative p-8 hover:bg-white/[.02] transition-colors cursor-pointer">
            <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 ease-out" style={{ background: featured.accentColor }} />

            {/* Category + date */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="flex items-center gap-2 px-2.5 py-1 rounded-lg text-white text-[10px] font-display font-bold uppercase tracking-wider"
                style={{ background: `${featured.accentColor}22`, color: featured.accentColor, border: `1px solid ${featured.accentColor}44` }}
              >
                <featured.Icon className="w-3 h-3" />
                {featured.category}
              </div>
              <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono">
                <CalendarDays className="w-3 h-3" />
                {featured.date}
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-black uppercase leading-tight text-white group-hover:text-[#E8520A] transition-colors duration-300 mb-4">
              {featured.title}
            </h3>
            <p className="font-body text-sm italic leading-relaxed text-white/55 group-hover:text-white/75 transition-colors duration-300 mb-6">
              {featured.excerpt}
            </p>
            <Link
              href={`/front/blog/${featured.slug}`}
              className="inline-flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-widest text-[#E8520A] border-b border-[#E8520A]/30 hover:border-[#E8520A] pb-px transition-colors group/link"
            >
              Lire l&apos;article
              <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </article>

          {/* Secondary articles */}
          <div className="flex flex-col divide-y divide-white/[.06]">
            {rest.map((item) => {
              const Icon = item.Icon;
              return (
                <article
                  key={item.slug}
                  className="group relative flex-1 p-6 hover:bg-white/[.02] transition-colors cursor-pointer"
                >
                  <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 ease-out" style={{ background: item.accentColor }} />

                  {/* Category + date */}
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-display font-bold uppercase tracking-wider"
                      style={{ background: `${item.accentColor}22`, color: item.accentColor, border: `1px solid ${item.accentColor}33` }}
                    >
                      <Icon className="w-2.5 h-2.5" />
                      {item.category}
                    </div>
                    <span className="text-[9px] font-mono text-white/25">{item.date}</span>
                  </div>

                  <h3 className="font-display text-sm font-bold uppercase leading-snug text-white/85 group-hover:text-white transition-colors duration-300 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs italic leading-relaxed text-white/40 group-hover:text-white/60 transition-colors duration-300 line-clamp-2 font-body">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/front/blog/${item.slug}`}
                    className="mt-3 inline-flex items-center gap-1 font-display text-[9px] font-bold uppercase tracking-widest text-white/30 group-hover:text-[#E8520A] transition-colors duration-300"
                  >
                    Lire
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="sm:hidden flex justify-center px-8 py-5 border-t border-white/[.06]">
          <Link
            href="/front/blog"
            className="font-display text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-[#E8520A] transition-colors"
          >
            Toutes les actualités →
          </Link>
        </div>
      </div>
    </section>
  );
}