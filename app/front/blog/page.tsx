"use client";

import Link from 'next/link';
import Image from 'next/image';
import { mockBlogOrNews } from '../../../lib/data/mockData';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';

export default function BlogPage() {
  // Filter for blog articles
  const blogPosts = mockBlogOrNews.filter((item) => item.category === 'Blog');

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-16">
      {/* Blog Hero Header */}
      <div className="bg-[#e8520a] text-white p-8 sm:p-12 border-4 border-black rounded-[2.5rem] shadow-[8px_8px_0px_0px_#0d0d0d] relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <span className="badge-honneur badge-black text-xs">Chronique & Réflexion</span>
          <h1 className="text-4xl sm:text-6xl font-black font-display uppercase tracking-tight leading-none">
            Espace Critique & Essais
          </h1>
          <p className="text-base sm:text-lg text-[#f5f0e8]/90 font-body leading-relaxed max-w-2xl">
            Retrouvez les chroniques littéraires, les essais de nos écrivains invités et les critiques approfondies sur les thèmes de cette 9ème édition du MILA.
          </p>
        </div>
      </div>

      {/* Blog Feed */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article 
            key={post.id} 
            className="bg-white border-2 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_#0d0d0d] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Card Header Media */}
              <div className="relative h-48 border-2 border-black rounded-2xl overflow-hidden bg-[#ede7da]">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* Card Meta */}
              <div className="flex items-center justify-between text-xs font-mono text-[#5c5c5c]">
                <div className="flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-[#1b6b3a]" />
                  <span>Chronique</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#e8520a]" />
                  <span>4 min read</span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-[#0d0d0d] hover:text-[#e8520a] transition duration-200">
                <Link href={`/front/blog/${post.id}`}>
                  {post.title}
                </Link>
              </h3>
              
              <p className="text-xs text-[#5c5c5c] font-body leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-black/[.05] flex items-center justify-between">
              <div className="text-[11px] font-mono text-[#7a7a7a]">
                Par <span className="font-semibold text-black">{post.author}</span>
              </div>
              <Link 
                href={`/front/blog/${post.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0d0d0d] text-white hover:bg-[#e8520a] text-xs font-bold uppercase tracking-wider font-display rounded-lg transition duration-200"
              >
                <span>Lire</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
