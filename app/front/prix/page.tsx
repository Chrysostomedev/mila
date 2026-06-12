"use client";

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Trophy, Award, Users, BookOpen, Star, Sparkles } from 'lucide-react';
import { mockPartenaires, type Partenaire } from '../../../lib/data/mockData';

/* ── Finalist books from the official MILA poster ────────────────────── */
const finalistBooks = [
  {
    id: 'fin-1',
    title: "Les Jours d'Après",
    author: 'Daouda Derra',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-2',
    title: "dja'nvouê!",
    author: 'Tiburce Koffi',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-3',
    title: "Dix Boules d'Akassa Ne Me Suffisent Pas",
    author: 'Bruno Adovignon Faihoun',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-4',
    title: 'Sœurs Esclaves',
    author: 'Maurice Bandaman',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-5',
    title: 'Al Shabah',
    author: 'Khalil Diallo',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-6',
    title: "Mes trois vagues à bonds d'âges",
    author: 'Boubi Hama',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&h=560&q=80',
  },
  {
    id: 'fin-7',
    title: 'Encre et Lumière',
    author: 'Elie Ramanankavana',
    genre: 'Roman',
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&h=560&q=80',
  },
];

const partnerColors = ['#E8520A', '#1B6B3A', '#C8940A', '#0D0D0D'];

function PartnerLogo({ partner, index }: { partner: Partenaire; index: number }) {
  const color = partnerColors[index % partnerColors.length];
  const initials = partner.name
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div className="flex items-center gap-3 px-5 py-3 rounded-xl border-2 border-black/10 bg-white" title={partner.name}>
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-black text-white text-xs shrink-0"
        style={{ background: color }}
      >
        {initials || partner.name[0]}
      </div>
      <span className="font-display text-[10px] font-bold uppercase tracking-wide text-[#0D0D0D] leading-tight max-w-[90px] truncate">
        {partner.name}
      </span>
    </div>
  );
}

export default function PrixPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const booksRef = useRef<HTMLDivElement>(null);
  const juryRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.2 });
  const booksInView = useInView(booksRef, { once: true, amount: 0.15 });
  const juryInView = useInView(juryRef, { once: true, amount: 0.2 });

  const [partners, setPartners] = useState<Partenaire[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_partenaires');
      if (stored) {
        try { setPartners(JSON.parse(stored)); } catch { setPartners(mockPartenaires); }
      } else {
        setPartners(mockPartenaires);
      }
    }
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 space-y-20">
      {/* ═══════════════════ HERO / POSTER HEADER ═══════════════════ */}
      <div ref={heroRef} className="text-center space-y-8">
        {/* Logo strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={heroInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-black shadow-[4px_4px_0px_0px_#0d0d0d]">
            <Image src="/img/logo.jpeg" alt="MILA Logo" fill className="object-cover" />
          </div>
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-3"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-display uppercase tracking-tighter leading-[0.9] text-[#0d0d0d]">
            Prix MILA
            <br />
            <span className="text-[#E8520A]">du Livre</span>
            <br />
            Francophone
          </h1>
          <div className="flex justify-center gap-3 items-center">
            <div className="h-1 w-16 bg-[#E8520A] rounded-full" />
            <span className="font-display text-2xl sm:text-3xl font-black text-[#C8940A]">2026</span>
            <div className="h-1 w-16 bg-[#E8520A] rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════ FINALISTS FRAME ═══════════════════ */}
      <motion.div
        ref={booksRef}
        initial={{ opacity: 0, y: 40 }}
        animate={booksInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* Orange-bordered frame */}
        <div className="border-4 border-[#E8520A] rounded-[2.5rem] p-6 sm:p-10 md:p-14 bg-gradient-to-br from-[#F5F0E8] via-white to-[#F5F0E8] shadow-[12px_12px_0px_0px_#0d0d0d] relative overflow-hidden">
          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-[#C8940A] rounded-tl-xl" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-[#C8940A] rounded-tr-xl" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-[#C8940A] rounded-bl-xl" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-[#C8940A] rounded-br-xl" />

          {/* Frame title */}
          <div className="text-center mb-10 sm:mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8520A] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white border-2 border-black shadow-[3px_3px_0px_0px_#0d0d0d]">
              <Sparkles className="w-3.5 h-3.5" />
              Sélection Officielle 2026
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-display uppercase tracking-tight text-[#0d0d0d] leading-tight">
              Les Livres Finalistes
              <br />
              <span className="text-[#E8520A]">du Prix MILA du Livre Francophone</span>
            </h2>
          </div>

          {/* Books grid: 4 on top, 3 on bottom centered */}
          <div className="space-y-8">
            {/* Top row: 4 books */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
              {finalistBooks.slice(0, 4).map((book, idx) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={booksInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] rounded-2xl border-2 border-black overflow-hidden shadow-[6px_6px_0px_0px_#0d0d0d] group-hover:shadow-[8px_8px_0px_0px_#E8520A] group-hover:-translate-y-1 transition-all duration-300 bg-[#ede7da]">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {/* Book info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                      <h3 className="text-sm font-black font-display uppercase leading-tight text-white line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-[11px] font-body text-white/80">
                        {book.author}
                      </p>
                    </div>
                    {/* Number badge */}
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#E8520A] border-2 border-black flex items-center justify-center">
                      <span className="text-[10px] font-mono font-bold text-white">{idx + 1}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom row: 3 books centered */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 max-w-[75%] mx-auto">
              {finalistBooks.slice(4).map((book, idx) => (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={booksInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + idx * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] rounded-2xl border-2 border-black overflow-hidden shadow-[6px_6px_0px_0px_#0d0d0d] group-hover:shadow-[8px_8px_0px_0px_#E8520A] group-hover:-translate-y-1 transition-all duration-300 bg-[#ede7da]">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                      <h3 className="text-sm font-black font-display uppercase leading-tight text-white line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-[11px] font-body text-white/80">
                        {book.author}
                      </p>
                    </div>
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#E8520A] border-2 border-black flex items-center justify-center">
                      <span className="text-[10px] font-mono font-bold text-white">{idx + 5}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ═══════════════════ JURY SECTION (Enhanced) ═══════════════════ */}
      <motion.section
        ref={juryRef}
        initial={{ opacity: 0, y: 40 }}
        animate={juryInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="bg-[#0d0d0d] text-white p-8 sm:p-12 border-4 border-black rounded-[2.5rem] shadow-[10px_10px_0px_0px_#e8520a] grid lg:grid-cols-[1.5fr_2fr] gap-8 items-center relative overflow-hidden"
      >
        {/* Decorative accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E8520A] via-[#C8940A] to-[#1B6B3A]" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#E8520A]/[0.05]" />

        <div className="space-y-4 relative">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#e8520a]" />
            <h3 className="font-display font-bold uppercase tracking-wider text-xs text-[#a8a8a8]">
              Le Grand Jury MILA
            </h3>
          </div>
          <h4 className="text-3xl font-black font-display uppercase leading-tight">
            Des personnalités indépendantes du monde littéraire
          </h4>
          <p className="text-xs text-[#d8d4ca] font-body leading-relaxed">
            Composé d&apos;universitaires, de critiques littéraires et d&apos;écrivains reconnus, le jury délibère de manière indépendante pour décerner les distinctions durant la cérémonie officielle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 relative">
          {[
            { name: 'Bessora', role: 'Présidente du Jury 2026' },
            { name: 'Gauz', role: 'Secrétaire Général' },
            { name: 'Yassin Diallo', role: "Critique d'Art" },
            { name: 'Charline Effah', role: 'Représentante Diaspora' },
          ].map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={juryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
              className="border border-white/10 p-4 rounded-xl space-y-1 hover:border-[#E8520A]/40 transition-colors duration-300"
            >
              <span className="font-display font-bold text-sm uppercase">{member.name}</span>
              <span className="block text-[10px] font-mono text-[#a8a8a8]">{member.role}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ═══════════════════ PARTNERS SECTION ═══════════════════ */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8520A] font-bold">
            Avec le soutien de
          </p>
          <h2 className="text-2xl font-black font-display uppercase tracking-wide text-[#0d0d0d]">
            Partenaires du Prix
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {partners.map((partner, index) => (
            <PartnerLogo key={partner.id} partner={partner} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
