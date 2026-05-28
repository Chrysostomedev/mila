"use client";

import React, { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { mockBlogOrNews } from '../../../../lib/data/mockData';
import { ArrowLeft, Calendar, User, BookOpen, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ActualiteDetailPage({ params }: PageProps) {
  const { slug } = use(params);

  // Find news article by id (slug corresponds to the id here)
  const post = mockBlogOrNews.find((item) => item.id === slug && item.category === 'Actualité');
  if (!post) {
    notFound();
  }

  // Get other news recommendations
  const otherNews = mockBlogOrNews.filter((item) => item.id !== post.id && item.category === 'Actualité');

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 space-y-10">
      {/* Back Button */}
      <div>
        <Link 
          href="/front/actualites" 
          className="inline-flex items-center gap-2 group px-5 py-2.5 bg-white border-2 border-black rounded-xl text-xs font-bold uppercase tracking-wider font-display shadow-[4px_4px_0px_0px_#0d0d0d] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#e8520a] group-hover:-translate-x-1 transition-transform" />
          <span>Toutes les actualités</span>
        </Link>
      </div>

      {/* Main Article Container */}
      <article className="bg-white border-4 border-black rounded-[2.5rem] overflow-hidden shadow-[12px_12px_0px_0px_#0d0d0d] space-y-8 pb-12">
        {/* Banner SVG image */}
        <div className="relative h-64 sm:h-96 bg-[#ede7da] border-b-4 border-black p-8 flex items-center justify-center">
          <Image 
            src={post.image} 
            alt={post.title} 
            fill
            className="object-contain p-6"
          />
          <div className="absolute bottom-6 left-6 badge-honneur badge-orange text-[10px]">
            Presse Officielle
          </div>
        </div>

        {/* Article Meta Header */}
        <div className="px-6 sm:px-12 space-y-4">
          <div className="flex items-center gap-4 text-xs font-mono text-[#5c5c5c]">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#e8520a]" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#1b6b3a]" />
              <span>Rédacteur : {post.author}</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
            {post.title}
          </h1>

          <div className="w-24 h-1 bg-[#1b6b3a]" />
        </div>

        {/* Article Text Content */}
        <div className="px-6 sm:px-12 font-body text-base text-[#292929] leading-relaxed max-w-3xl space-y-6">
          <p className="font-semibold text-lg text-[#0d0d0d] font-display uppercase border-l-4 border-[#e8520a] pl-4 italic">
            {post.excerpt}
          </p>
          <div className="whitespace-pre-line text-neutral-700">
            {post.content}
          </div>
        </div>

        {/* Share Section */}
        <div className="px-6 sm:px-12 pt-6 border-t border-black/[.06] flex justify-between items-center text-xs font-mono text-[#5c5c5c]">
          <span>MILA #9 — Meeting International du Livre et des Arts</span>
          <button 
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                alert("Lien copié dans le presse-papier !");
              }
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 border border-black hover:bg-[#ede7da] rounded font-bold uppercase tracking-wider transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Partager</span>
          </button>
        </div>
      </article>

      {/* Recommendations */}
      {otherNews.length > 0 && (
        <section className="space-y-6 pt-12 border-t-2 border-black/[.08]">
          <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
            À lire également
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {otherNews.map((item) => (
              <div 
                key={item.id}
                className="bg-white border-2 border-black rounded-3xl p-6 shadow-[4px_4px_0px_0px_#0d0d0d] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all space-y-3"
              >
                <span className="text-[10px] font-mono text-[#e8520a]">{item.date}</span>
                <h3 className="text-md font-bold font-display uppercase leading-tight">
                  <Link href={`/front/actualites/${item.id}`} className="hover:text-[#e8520a] transition">
                    {item.title}
                  </Link>
                </h3>
                <p className="text-xs text-[#5c5c5c] font-body line-clamp-2">{item.excerpt}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
