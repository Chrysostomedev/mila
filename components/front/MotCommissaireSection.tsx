"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getMotCommissaire, type MotCommissaire } from '../../lib/data/mockData';

export default function MotCommissaireSection() {
  const [mot, setMot] = useState<MotCommissaire | null>(null);

  useEffect(() => {
    setMot(getMotCommissaire());
  }, []);

  if (!mot) return null;

  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative bg-[#0d0d0d] rounded-[2.5rem] border-4 border-black shadow-[10px_10px_0px_0px_#E8520A] overflow-hidden"
      >
        {/* Decorative top accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E8520A] via-[#C8940A] to-[#1B6B3A]" />

        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative px-8 py-16 sm:px-16 sm:py-20 max-w-4xl mx-auto text-center space-y-10">
          {/* Edition badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8520A] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              {mot.edition} — {mot.year}
            </span>
          </motion.div>

          {/* Large decorative quote mark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.15, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            <svg
              viewBox="0 0 100 80"
              className="w-20 h-16 text-[#E8520A]"
              fill="currentColor"
            >
              <path d="M0 60V40C0 17.9 17.9 0 40 0h5v16h-5C25.7 16 16 25.7 16 40v4h24v36H0V60zM56 60V40C56 17.9 73.9 0 96 0h4v16h-4C83.7 16 72 25.7 72 40v4h24v36H56V60z" />
            </svg>
          </motion.div>

          {/* Message */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl font-body text-[#e8e4dc] leading-relaxed italic"
          >
            &ldquo;{mot.message}&rdquo;
          </motion.blockquote>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-[#E8520A] to-transparent"
          />

          {/* Author attribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="space-y-2"
          >
            <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
              {mot.authorName}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#C8940A]">
              {mot.authorTitle}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
