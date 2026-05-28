import Image from 'next/image';
import Countdown from '../Countdown';

export default function Hero() {
  return (
    <section className="relative -mt-2 w-full">
      <div className="absolute inset-0 -z-10 h-96 w-full overflow-hidden">
        <Image
          src="/images/flyer.png"
          alt="Édition précédente"
          fill
          className="object-cover object-center blur-sm brightness-90"
          priority
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-24 sm:px-8">
        <div className="max-w-2xl text-white">
          <p className="rounded-full bg-[#e8520a]/90 px-3 py-1 text-sm font-semibold uppercase tracking-[0.18em]">MILA #9 — 23-25 juillet 2026</p>
          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">Meeting International du Livre et des Arts Associés</h1>
          <p className="mt-4 max-w-lg text-orange-600 leading-7">Ressusciter le Futur, Visualiser le Passé — Bibliothèque Hortense Aka-Anghui, Abidjan.</p>
          <div className="mt-6">
            <Countdown target="2026-07-23T09:00:00" />
          </div>
          <div className="mt-8 flex gap-4">
            <a href="/front/programme" className="inline-flex items-center rounded-full bg-white px-5 py-3 font-semibold text-[#0d0d0d]">Voir le programme</a>
            <a href="/front/inscription" className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 font-semibold text-white bg-orange-600">S'inscrire</a>
          </div>
        </div>
        <div className="hidden w-80 shrink-0 sm:block">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg">
            <Image src="/images/flyer-mila.png" alt="Livre" width={440} height={580} className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
