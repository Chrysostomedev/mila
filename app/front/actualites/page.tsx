"use client";

import Link from 'next/link';
import Image from 'next/image';
import { mockBlogOrNews } from '../../../lib/data/mockData';
import { ArrowRight, Calendar, User, MessageCircle } from 'lucide-react';

export default function ActualitesPage() {
  // Filter for actualities only
  const news = mockBlogOrNews.filter((item) => item.category === 'Actualité');
  
  // Highlight the first post
  const featured = news[0];
  const regularNews = news.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="badge-honneur badge-orange text-xs">MILA #9 Presse</span>
        <h1 className="text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
          Actualités & Communiqués
        </h1>
        <p className="text-sm text-[#5c5c5c] font-body">
          Suivez en direct l&apos;évolution des préparatifs, les annonces de sélections littéraires et les coulisses du salon d&apos;Abidjan.
        </p>
      </div>

      {/* Featured News Block: Extremely Atypical Layout */}
      {featured && (
        <section className="grid lg:grid-cols-2 border-4 border-black rounded-[2.5rem] bg-white overflow-hidden shadow-[12px_12px_0px_0px_#0d0d0d]">
          {/* Cover image with graphic overlay */}
          <div className="relative h-80 lg:h-full border-b-4 lg:border-b-0 lg:border-r-4 border-black bg-[#ede7da]">
            <Image 
              src={featured.image} 
              alt={featured.title} 
              fill
              className="object-cover p-8"
            />
            <div className="absolute top-6 left-6 badge-honneur badge-black text-[10px]">
              À la une
            </div>
          </div>
          {/* Metadata and content */}
          <div className="p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-xs font-mono text-[#5c5c5c]">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#e8520a]" />
                  <span>{featured.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#1b6b3a]" />
                  <span>Par : {featured.author}</span>
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-display uppercase leading-tight hover:text-[#e8520a] transition duration-200">
                <Link href={`/front/actualites/${featured.id}`}>
                  {featured.title}
                </Link>
              </h2>
              <p className="text-sm font-body text-[#5c5c5c] leading-relaxed">
                {featured.excerpt}
              </p>
            </div>
            
            <div>
              <Link 
                href={`/front/actualites/${featured.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#e8520a] text-white hover:bg-[#0d0d0d] text-xs font-bold uppercase tracking-wider font-display rounded-xl transition duration-200 shadow-[4px_4px_0px_0px_#0d0d0d]"
              >
                <span>Lire l&apos;intégralité</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Grid of standard News */}
      {regularNews.length > 0 && (
        <section className="space-y-8">
          <h3 className="text-2xl font-black font-display uppercase tracking-widest border-b-2 border-black pb-3">
            Dernières publications
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {regularNews.map((item) => (
              <article 
                key={item.id}
                className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:-translate-y-1 hover:translate-x-0.5 hover:shadow-[8px_8px_0px_0px_#0d0d0d] transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs font-mono text-[#5c5c5c]">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#e8520a]" />
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#1b6b3a]" />
                      <span>{item.author}</span>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold font-display uppercase hover:text-[#e8520a] transition">
                    <Link href={`/front/actualites/${item.id}`}>
                      {item.title}
                    </Link>
                  </h4>
                  <p className="text-xs text-[#5c5c5c] font-body leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[.05] flex items-center justify-between">
                  <Link 
                    href={`/front/actualites/${item.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wide text-[#e8520a] hover:text-[#0d0d0d] transition"
                  >
                    <span>Découvrir</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-[10px] font-mono px-2 py-0.5 border border-black rounded bg-[#f5f0e8] uppercase font-bold text-[#5c5c5c]">
                    Communiqué
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
