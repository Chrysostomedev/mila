"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp } from 'lucide-react';
import { getParticipantsEditions, type ParticipantsEdition } from '../../lib/data/mockData';

function AnimatedNumber({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {

    let start = 0;
    const duration = 2000; // 2s
    const increment = target / (duration / 16);
    let rafId: number;

    const animate = () => {
      start += increment;
      if (start >= target) {
        setCount(target);
        return;
      }
      setCount(Math.floor(start));
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString('fr-FR')}
    </span>
  );
}

const editionColors = [
  { bg: 'bg-[#E8520A]', shadow: 'shadow-[8px_8px_0px_0px_#0d0d0d]', text: 'text-white' },
  { bg: 'bg-[#1B6B3A]', shadow: 'shadow-[8px_8px_0px_0px_#0d0d0d]', text: 'text-white' },
  { bg: 'bg-[#C8940A]', shadow: 'shadow-[8px_8px_0px_0px_#0d0d0d]', text: 'text-white' },
  { bg: 'bg-[#0d0d0d]', shadow: 'shadow-[8px_8px_0px_0px_#E8520A]', text: 'text-white' },
];

export default function ParticipantsCounter() {
  const [editions, setEditions] = useState<ParticipantsEdition[]>([]);

  useEffect(() => {
    setEditions(getParticipantsEditions());
  }, []);

  if (editions.length === 0) return null;

  const totalParticipants = editions.reduce((sum, e) => sum + e.count, 0);

  return (
    <section className="py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14 space-y-4"
      >
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8520A] font-bold">
          <TrendingUp className="w-4 h-4" />
          Une communauté grandissante
        </span>
        <h2 className="text-4xl sm:text-5xl font-black font-display uppercase tracking-tight text-[#0d0d0d]">
          Nos Participants
        </h2>
      </motion.div>

      {/* Edition cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-14">
        {editions.map((edition, index) => {
          const color = editionColors[index % editionColors.length];
          return (
            <motion.div
              key={edition.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className={`${color.bg} ${color.shadow} ${color.text} border-2 border-black rounded-[2.5rem] p-8 sm:p-10 flex flex-col items-center text-center space-y-4 hover:-translate-y-1 transition-transform duration-200`}
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] opacity-80">
                {edition.edition}
              </span>
              <div className="text-5xl sm:text-6xl font-black font-display">
                <AnimatedNumber target={edition.count} />
              </div>
              <span className="font-body text-sm opacity-80">
                participants en {edition.year}
              </span>
            </motion.div>
          );
        })}

        {/* Total aggregate card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 + editions.length * 0.15 }}
          className="bg-[#F5F0E8] border-2 border-black rounded-[2.5rem] p-8 sm:p-10 flex flex-col items-center text-center space-y-4 shadow-[8px_8px_0px_0px_#0d0d0d] hover:-translate-y-1 transition-transform duration-200"
        >
          <div className="p-3 bg-[#E8520A] rounded-2xl border-2 border-black">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="text-5xl sm:text-6xl font-black font-display text-[#0d0d0d]">
            <AnimatedNumber target={totalParticipants} />+
          </div>
          <span className="font-body text-sm text-[#5c5c5c]">
            participants au total
          </span>
        </motion.div>
      </div>
    </section>
  );
}
