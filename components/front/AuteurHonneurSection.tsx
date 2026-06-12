"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { getAuteurHonneur, type AuteurHonneur } from '../../lib/data/mockData';

export default function AuteurHonneurSection() {
  const [auteur, setAuteur] = useState<AuteurHonneur | null>(null);

  useEffect(() => {
    setAuteur(getAuteurHonneur());
  }, []);

  if (!auteur) return null;

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8520A]/5 via-[#F5F0E8] to-[#C8940A]/10" />
        {/* Decorative orange circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#E8520A]/[0.06]" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-[#C8940A]/[0.06]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E8520A] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white border-2 border-black shadow-[4px_4px_0px_0px_#0d0d0d]">
            <Star className="w-3.5 h-3.5" />
            {auteur.edition} — Auteur à l&apos;honneur
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-center">
          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Orange decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-[2.5rem] border-4 border-[#E8520A]/30" />
            <div className="relative aspect-[3/4] rounded-[2.5rem] border-4 border-black overflow-hidden shadow-[12px_12px_0px_0px_#0d0d0d] bg-[#ede7da]">
              <Image
                src={auteur.photo}
                alt={auteur.name}
                fill
                className="object-cover"
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Country badge */}
              <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 text-[11px] font-bold font-mono text-[#0d0d0d]">
                🇨🇮 {auteur.country}
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Title */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8520A] font-bold">
                {auteur.title}
              </p>
              <h2 className="text-5xl sm:text-6xl font-black font-display uppercase tracking-tight leading-none text-[#0d0d0d]">
                {auteur.name}
              </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-[#E8520A] to-[#C8940A] rounded-full" />
            </div>

            {/* Quote */}
            <div className="relative bg-[#E8520A]/[0.06] border-l-4 border-[#E8520A] rounded-r-2xl p-6">
              <Quote className="absolute -top-3 -left-1 w-8 h-8 text-[#E8520A]/30 rotate-180" />
              <p className="text-xl sm:text-2xl font-display italic text-[#0d0d0d] leading-relaxed">
                {auteur.quote}
              </p>
            </div>

            {/* Bio excerpt */}
            <p className="text-sm text-[#5c5c5c] font-body leading-relaxed max-w-lg">
              {auteur.bio}
            </p>

            {/* CTA */}
            <Link
              href={`/front/auteurs/${auteur.slug}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0d0d0d] text-white font-display text-sm font-bold uppercase tracking-wider rounded-xl border-2 border-black shadow-[6px_6px_0px_0px_#E8520A] hover:shadow-[8px_8px_0px_0px_#E8520A] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200"
            >
              Découvrir son portrait
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
