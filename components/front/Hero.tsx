import Image from 'next/image';
import Countdown from '../Countdown';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden -mt-16">

      {/* ── Image de fond pleine largeur / pleine hauteur ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/mila1.jpeg"
          alt="MILA #9 — 23-25 Juillet 2026"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* ── Overlay très léger juste pour la lisibilité du texte en bas ── */}
      <div className="absolute inset-0 z-0 bg-black/30" />

      {/* ── Contenu : badge + countdown + CTAs, en bas de section ── */}
      <div className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-16 sm:px-10 sm:pb-20">
        <div className="mx-auto w-full max-w-7xl">

          {/* Badge édition */}
          <span
            className="inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white"
            style={{ background: '#e8520a' }}
          >
            MILA #9 — 23-25 Juillet 2026
          </span>

          {/* Countdown */}
          <div className="mt-4">
            <Countdown target="2026-07-23T09:00:00" />
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="/front/programme"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm ring-1 ring-white/30 transition hover:bg-white/25"
            >
              Voir le programme
            </a>
            <a
              href="/front/inscription"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 active:scale-95"
              style={{ background: '#e8520a' }}
            >
              S'inscrire
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}