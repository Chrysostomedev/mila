"use client";

import React, { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { mockBlogOrNews } from '../../../../lib/data/mockData';
import { ArrowLeft, Clock, User, BookOpen, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function BlogPostDetailPage({ params }: PageProps) {
  const { id } = use(params);

  // Find blog post by id
  const post = mockBlogOrNews.find((item) => item.id === id && item.category === 'Blog');
  if (!post) {
    notFound();
  }

  // Get other blog post suggestions
  const otherPosts = mockBlogOrNews.filter((item) => item.id !== post.id && item.category === 'Blog');

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 space-y-10">
      {/* Back Button */}
      <div>
        <Link 
          href="/front/blog" 
          className="inline-flex items-center gap-2 group px-5 py-2.5 bg-white border-2 border-black rounded-xl text-xs font-bold uppercase tracking-wider font-display shadow-[4px_4px_0px_0px_#0d0d0d] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#e8520a] group-hover:-translate-x-1 transition-transform" />
          <span>Retour aux chroniques</span>
        </Link>
      </div>

      {/* Main Blog Post Article */}
      <article className="bg-white border-4 border-black rounded-[2.5rem] overflow-hidden shadow-[12px_12px_0px_0px_#0d0d0d] space-y-8 pb-12">
        {/* Cover Media */}
        <div className="relative h-64 sm:h-96 bg-[#ede7da] border-b-4 border-black p-8 flex items-center justify-center">
          <Image 
            src={post.image} 
            alt={post.title} 
            fill
            className="object-contain p-6"
          />
          <div className="absolute bottom-6 left-6 badge-honneur badge-green text-[10px]">
            Essai Littéraire
          </div>
        </div>

        {/* Header Block */}
        <div className="px-6 sm:px-12 space-y-4">
          <div className="flex items-center gap-4 text-xs font-mono text-[#5c5c5c]">
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#1b6b3a]" />
              <span>Auteur : {post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#e8520a]" />
              <span>Lecture : 4 min</span>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
            {post.title}
          </h1>

          <div className="w-24 h-1 bg-[#e8520a]" />
        </div>

        {/* Content Body */}
        <div className="px-6 sm:px-12 font-body text-base text-[#292929] leading-relaxed max-w-3xl space-y-6">
          <p className="font-semibold text-lg text-[#0d0d0d] font-display uppercase border-l-4 border-[#1b6b3a] pl-4 italic">
            {post.excerpt}
          </p>
          <div className="whitespace-pre-line text-neutral-700">
            {post.content}
          </div>
        </div>

        {/* Footer Meta */}
        <div className="px-6 sm:px-12 pt-6 border-t border-black/[.06] flex justify-between items-center text-xs font-mono text-[#5c5c5c]">
          <span>Espace Critique MILA #9</span>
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
            <span>Partager l&apos;essai</span>
          </button>
        </div>
      </article>

      {/* Other Posts */}
      {otherPosts.length > 0 && (
        <section className="space-y-6 pt-12 border-t-2 border-black/[.08]">
          <h2 className="text-2xl font-black font-display uppercase tracking-wider text-[#0d0d0d]">
            D&apos;autres chroniques à explorer
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {otherPosts.map((item) => (
              <div 
                key={item.id}
                className="bg-white border-2 border-black rounded-3xl p-6 shadow-[4px_4px_0px_0px_#0d0d0d] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all space-y-3"
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#1b6b3a]">{item.author}</span>
                  <span className="text-[#e8520a]">MILA Blog</span>
                </div>
                <h3 className="text-md font-bold font-display uppercase leading-tight">
                  <Link href={`/front/blog/${item.id}`} className="hover:text-[#e8520a] transition">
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
