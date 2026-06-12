import { Palette, Camera, Landmark, Brush, Eye, ArrowRight } from 'lucide-react';

const arts = [
  {
    Icon: Palette,
    title: 'Expositions Plastiques',
    subtitle: 'Peintures & Installations',
    description:
      'Des artistes visuels africains exposent leurs oeuvres en résonance avec les thèmes du festival. Peintures, sculptures et installations immersives dialoguant avec la littérature.',
    color: '#C8940A',
    image: '/img/livre.jpeg',
    tag: 'Arts Visuels',
  },
  {
    Icon: Camera,
    title: 'Galerie Photographique',
    subtitle: 'Reportages & Portraits d\'auteurs',
    description:
      'Une galerie dédiée au reportage culturel : portraits d\'auteurs en situation, coulisses du festival et témoignages photographiques des éditions précédentes du MILA.',
    color: '#E8520A',
    image: '/img/mila2.jpeg',
    tag: 'Photographie',
  },
  {
    Icon: Landmark,
    title: 'Patrimoine & Découverte',
    subtitle: 'Circuits culturels à Abidjan',
    description:
      'Circuits guidés à Port-Bouët et Abidjan, visites de la Bibliothèque Hortense Aka-Anghui et des sites emblématiques culturels de la lagune. Un programme pensé pour les festivaliers.',
    color: '#1B6B3A',
    image: '/img/conf.jpeg',
    tag: 'Tourisme Culturel',
  },
  {
    Icon: Brush,
    title: 'Ateliers de Pratique Artistique',
    subtitle: 'Dessin, calligraphie & BD',
    description:
      'Des illustrateurs de renom animent des ateliers de dessin, de calligraphie et de bande dessinée ouverts à tous, jeunes et adultes, pour révéler l\'artiste qui sommeille en chacun.',
    color: '#C8940A',
    image: '/img/mila1.jpeg',
    tag: 'Atelier',
  },
];

export default function ArtsSection() {
  return (
    <section className="mt-20" id="arts">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-3">
          <span
            className="inline-flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm text-white"
            style={{ background: '#C8940A' }}
          >
            <Eye className="w-3.5 h-3.5" />
            Arts associés
          </span>
          <h2
            className="font-display font-black uppercase text-[#0D0D0D] leading-none"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
          >
            Expositions & Arts Visuels
          </h2>
          <p className="font-body text-sm text-[#5C5C5C] max-w-lg leading-relaxed">
            Au-delà des mots, le MILA célèbre la création sous toutes ses formes. Peinture, photographie, patrimoine et pratiques artistiques se mêlent aux rencontres littéraires.
          </p>
        </div>
        <a
          href="/front/programme"
          className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider px-5 py-3 border-2 border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-all duration-200 rounded-sm shrink-0 group"
        >
          Voir tout
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Bento grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Featured first card — full width on md */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-2xl border-2 border-[#0D0D0D] shadow-[6px_6px_0px_0px_#0D0D0D] hover:shadow-[10px_10px_0px_0px_#0D0D0D] transition-all duration-300 cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5">
          <div className="relative h-64 sm:h-80 overflow-hidden">
            <img
              src={arts[0].image}
              alt={arts[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to right, ${arts[0].color}dd 0%, ${arts[0].color}44 50%, transparent 100%)`,
              }}
            />
            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div
                className="inline-flex items-center gap-2 w-fit mb-3 px-3 py-1.5 rounded-full text-white text-[10px] font-display font-bold uppercase tracking-wider"
                style={{ background: `${arts[0].color}cc` }}
              >
                {(() => {
                  const FeaturedIcon = arts[0].Icon;
                  return <FeaturedIcon className="w-3.5 h-3.5" />;
                })()}
                {arts[0].tag}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white leading-tight mb-2">
                {arts[0].title}
              </h3>
              <p className="font-display text-sm font-semibold text-white/80 uppercase tracking-wide mb-3">
                {arts[0].subtitle}
              </p>
              <p className="font-body text-sm text-white/70 max-w-xl leading-relaxed">
                {arts[0].description}
              </p>
            </div>
          </div>
        </div>

        {/* Remaining cards */}
        {arts.slice(1).map((art) => {
          const Icon = art.Icon;
          return (
            <div
              key={art.title}
              className="group relative overflow-hidden rounded-2xl border-2 border-[#0D0D0D] shadow-[4px_4px_0px_0px_#0D0D0D] hover:shadow-[7px_7px_0px_0px_#0D0D0D] transition-all duration-300 cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 bg-white"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden border-b-2 border-[#0D0D0D]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `linear-gradient(to top, ${art.color}cc 0%, transparent 60%)`,
                  }}
                />
                {/* Tag */}
                <div
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-white text-[9px] font-display font-bold uppercase tracking-wider border border-white/30 backdrop-blur-sm"
                  style={{ background: `${art.color}cc` }}
                >
                  {art.tag}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ background: art.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <p
                    className="font-display text-[9px] font-bold uppercase tracking-[0.15em]"
                    style={{ color: art.color }}
                  >
                    {art.subtitle}
                  </p>
                </div>
                <h3 className="font-display text-base font-black uppercase text-[#0D0D0D] leading-tight group-hover:text-[#E8520A] transition-colors duration-300">
                  {art.title}
                </h3>
                <p className="font-body text-xs text-[#5C5C5C] leading-relaxed line-clamp-3">
                  {art.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
