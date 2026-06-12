"use client";

import { useState } from 'react';
import {
  Coffee, BookOpen, Palette, Mic2, Users, PenTool,
  Camera, Landmark, MapPin, ArrowRight,
} from 'lucide-react';

type Activity = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  color: string;
  image: string;
  Icon: React.ElementType;
  count: string;
};

const activities: Activity[] = [
  {
    id: 'cafe',
    title: 'Cafés Littéraires',
    subtitle: 'Rencontres intimes avec les auteurs',
    description:
      'Des échanges chaleureux où les écrivains partagent leurs inspirations, leurs doutes et leurs récits dans une atmosphère conviviale et intimiste.',
    tag: 'Dialogue',
    color: '#1B6B3A',
    image: '/img/conf.jpeg',
    Icon: Coffee,
    count: '12 séances',
  },
  {
    id: 'lectures',
    title: 'Lectures Publiques',
    subtitle: 'La voix des mots',
    description:
      'Frémissez au son des textes lus par leurs propres auteurs. Une expérience viscérale et poétique qui transforme chaque phrase en émotion partagée.',
    tag: 'Performance',
    color: '#E8520A',
    image: '/img/mila2.jpeg',
    Icon: BookOpen,
    count: '8 lectures',
  },
  {
    id: 'expositions',
    title: 'Expositions & Arts Visuels',
    subtitle: 'Quand le livre rencontre l\'image',
    description:
      'Peintures, photographies et installations plastiques qui dialoguent avec la littérature pour offrir une expérience sensorielle totale sur les 3 jours du festival.',
    tag: 'Arts Visuels',
    color: '#C8940A',
    image: '/img/livre.jpeg',
    Icon: Palette,
    count: '5 expositions',
  },
  {
    id: 'slam',
    title: 'Slam & Poésie',
    subtitle: 'Le verbe en feu',
    description:
      'Joutes verbales, poétiques et performances slam qui font vibrer la langue française et les langues africaines avec une énergie électrisante et contemporaine.',
    tag: 'Scène Ouverte',
    color: '#0D0D0D',
    image: '/img/mila1.jpeg',
    Icon: Mic2,
    count: '6 soirées',
  },
  {
    id: 'panels',
    title: 'Panels & Débats',
    subtitle: 'Les idées en mouvement',
    description:
      'Tables rondes et conférences animées par des intellectuels, critiques et auteurs africains et internationaux autour du thème : Ressusciter le Futur, Visualiser le Passé.',
    tag: 'Conférence',
    color: '#1B6B3A',
    image: '/img/conf.jpeg',
    Icon: Users,
    count: '10 panels',
  },
  {
    id: 'ateliers',
    title: 'Ateliers Créatifs',
    subtitle: 'Écrire, c\'est apprendre à voir',
    description:
      'Ateliers d\'écriture créative, d\'illustration et de contes destinés aux jeunes et aux adultes. Une invitation à plonger dans l\'acte créateur avec des auteurs confirmés.',
    tag: 'Atelier',
    color: '#E8520A',
    image: '/img/mila2.jpeg',
    Icon: PenTool,
    count: '9 ateliers',
  },
  {
    id: 'photo',
    title: 'Atelier Photo & Reportage',
    subtitle: 'Capturer l\'instant littéraire',
    description:
      'Apprenez les codes du reportage culturel avec des photographes professionnels. Immortalisez les coulisses du festival et les portraits d\'auteurs en situation.',
    tag: 'Photographie',
    color: '#C8940A',
    image: '/img/mila1.jpeg',
    Icon: Camera,
    count: '3 ateliers',
  },
  {
    id: 'tourisme',
    title: 'Activités Touristiques',
    subtitle: 'Découvrir Port-Bouët & Abidjan',
    description:
      'Visites guidées du patrimoine de Port-Bouët, circuits culturels à Abidjan, visite de la Bibliothèque Hortense Aka-Anghui et découverte des lieux emblématiques de la côte.',
    tag: 'Tourisme Culturel',
    color: '#1B6B3A',
    image: '/img/conf.jpeg',
    Icon: Landmark,
    count: '4 circuits',
  },
];

export default function Activities() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="mt-20 mb-8" id="activites">
      {/* Section Header */}
      <div className="text-center mb-14 space-y-4 px-4">
        <span
          className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-sm text-white"
          style={{ background: '#E8520A' }}
        >
          <MapPin className="w-3.5 h-3.5" />
          Au programme
        </span>
        <h2
          className="font-display font-black uppercase text-[#0D0D0D] leading-none"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
        >
          Les Activités du MILA
        </h2>
        <p className="font-body text-[#5C5C5C] max-w-xl mx-auto text-sm leading-relaxed">
          Trois jours d'immersion totale dans la création littéraire et artistique.
          Du 23 au 25 Juillet 2026 à la Bibliothèque Hortense Aka-Anghui, Port-Bouët.
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="h-px w-16 bg-[#E8520A]" />
          <div className="w-2 h-2 rounded-full bg-[#E8520A]" />
          <div className="h-px w-16 bg-[#E8520A]" />
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((act) => {
          const Icon = act.Icon;
          return (
            <article
              key={act.id}
              onMouseEnter={() => setHovered(act.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden rounded-2xl border-2 border-[#0D0D0D] cursor-pointer transition-all duration-500 shadow-[4px_4px_0px_0px_#0D0D0D] hover:shadow-[8px_8px_0px_0px_#0D0D0D] hover:-translate-x-0.5 hover:-translate-y-0.5 bg-white"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden border-b-2 border-[#0D0D0D]">
                <img
                  src={act.image}
                  alt={act.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-80"
                  style={{
                    background: `linear-gradient(to top, ${act.color}ee 0%, ${act.color}44 50%, transparent 100%)`,
                  }}
                />

                {/* Icon badge */}
                <div
                  className="absolute top-3 left-3 w-9 h-9 flex items-center justify-center rounded-xl border-2 border-white/30 backdrop-blur-sm text-white"
                  style={{ background: `${act.color}cc` }}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Tag pill */}
                <div
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-white text-[9px] font-display font-bold uppercase tracking-wider border border-white/30 backdrop-blur-sm"
                  style={{ background: `${act.color}cc` }}
                >
                  {act.tag}
                </div>

                {/* Count */}
                <div className="absolute bottom-3 left-3 font-mono text-white/90 text-[10px] font-bold tracking-wider flex items-center gap-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block"
                  />
                  {act.count}
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-2">
                <p
                  className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300"
                  style={{ color: act.color }}
                >
                  {act.subtitle}
                </p>
                <h3 className="font-display text-base font-black uppercase tracking-wide text-[#0D0D0D] leading-tight group-hover:text-[#E8520A] transition-colors duration-300">
                  {act.title}
                </h3>
                <p className="font-body text-[11px] text-[#5C5C5C] leading-relaxed line-clamp-3">
                  {act.description}
                </p>

                {/* Bottom link */}
                <div className="pt-2 flex items-center justify-between border-t border-black/[.06]">
                  <a
                    href="/front/programme"
                    className="font-display text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all duration-200 hover:gap-2.5"
                    style={{ color: act.color }}
                  >
                    Programme
                    <ArrowRight className="w-3 h-3" />
                  </a>
                  <div
                    className="w-2 h-2 rounded-full transition-all duration-300 group-hover:scale-150"
                    style={{ background: act.color }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <a
          href="/front/programme"
          className="inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-widest px-8 py-4 border-2 border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white transition-all duration-200 rounded-sm group"
        >
          Voir le programme complet
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
