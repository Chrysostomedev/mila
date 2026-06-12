"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { href: '/front/programme',    label: 'Programme'   },
  { href: '/front/actualites',   label: 'Actualités'  },
  { href: '/front/blog',         label: 'Blog'        },
  { href: '/front/auteurs',      label: 'Auteurs'     },
  // { href: '/front/ecrivain',     label: 'Écrivains'   },
  // { href: '/front/librairie',    label: 'Librairie'   },
  // { href: '/front/services',     label: 'Services'    },
  { href: '/front/galerie',      label: 'Galerie'     },
  { href: '/front/partenaires',  label: 'Partenaires' },
  { href: '/front/pays-invites', label: 'Pays invité' },
  { href: '/front/prix',         label: 'Prix MILA'   },
  // { href: '/front/inscription',  label: 'S\'inscrire' },
];

export default function FrontHeader() {
  const [open, setOpen] = useState(false);

  // Animations variants
  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1] as const,
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1] as const,
        delayChildren: 0.1,
        staggerChildren: 0.07
      }
    }
  };

  const itemVariants = {
    closed: { y: 30, opacity: 0, transition: { duration: 0.3 } },
    open: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" as const } }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F5F0E8]/90 backdrop-blur-md border-b border-black/8">
        {/* Bande déco top */}
        <div
          className="h-[3px]"
          style={{
            background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
          }}
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-8">

          {/* Logo image */}
          <Link href="/" className="shrink-0 transition-opacity hover:opacity-90">
            <Image
              src="/img/logo.jpeg"
              alt="MILA — Meeting International du Livre et des Arts"
              width={520}
              height={58}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Nav desktop: Wrap elegantly, using tight margins and styling */}
          <nav className="hidden xl:flex flex-wrap items-center gap-x-2 gap-y-1 justify-end max-w-[80%]">
            {menuItems.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="font-display text-[10px] font-bold tracking-[0.1em] uppercase
                  whitespace-nowrap px-2.5 py-1 text-[#0D0D0D]/75
                  hover:text-[#E8520A] hover:bg-[#E8520A]/5
                  rounded-[2px] transition-all duration-200"
              >
                {m.label}
              </Link>
            ))}
          </nav>

          {/* Burger mobile - elegant micro-animation */}
          <button
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((s) => !s)}
            className="xl:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] shrink-0 z-[60] relative"
          >
            <span className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[7px] bg-white' : ''}`} />
            <span className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300 ${open ? 'opacity-0 scale-x-0 bg-white' : ''}`} />
            <span className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[7px] bg-white' : ''}`} />
          </button>
        </div>
      </header>

      {/* Full-Screen Premium Animated Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-50 bg-[#0D0D0D] text-white flex flex-col md:flex-row"
          >
            {/* Left Column (Information / Aesthetic Watermark) */}
            <div className="hidden md:flex md:w-[40%] bg-[#E8520A]/5 border-r border-white/5 flex-col justify-between p-12 relative overflow-hidden">
              {/* Background graphic */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                <span className="font-display text-[16vw] font-black tracking-tighter">MILA</span>
              </div>

              <div>
                <span className="text-[10px] tracking-[0.25em] font-bold text-[#E8520A] uppercase block mb-4">MILA #9</span>
                <h3 className="font-display text-3xl font-black uppercase leading-tight tracking-wide text-[#F5F0E8]">
                  Ressusciter le Futur,<br />Visualiser le Passé.
                </h3>
              </div>

              <div className="space-y-6 text-sm text-[#F5F0E8]/60">
                <div>
                  <p className="font-bold text-[#E8520A]">Lieu</p>
                  <p>Bibliothèque Hortense Aka-Anghui</p>
                  <p>Port-Bouët, Abidjan</p>
                </div>
                <div>
                  <p className="font-bold text-[#E8520A]">Dates</p>
                  <p>23 — 25 Juillet 2026</p>
                </div>
                {/* <div className="pt-4 border-t border-white/10 flex gap-4">
                  <a href="/admin/login" className="text-xs hover:text-[#E8520A] transition-colors font-bold uppercase tracking-wider">Espace Admin →</a>
                </div> */}
              </div>
            </div>

            {/* Right Column (Navigation items) */}
            <div className="flex-1 flex flex-col justify-between p-8 md:p-16 pt-24 md:pt-16 relative">
              {/* Watermark for mobile */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] md:hidden select-none pointer-events-none">
                <span className="font-display text-[30vw] font-black">MILA</span>
              </div>

              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-x-8 max-w-2xl my-auto z-10">
                {menuItems.map((m, i) => (
                  <motion.div key={m.href} variants={itemVariants}>
                    <Link
                      href={m.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-4 py-2 text-2xl md:text-3xl font-display font-black uppercase tracking-wider text-white hover:text-[#E8520A] transition-colors duration-300"
                    >
                      <span className="text-[#E8520A] text-xs font-mono group-hover:translate-x-1 transition-transform">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      {m.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom footer overlay info */}
              <div className="border-t border-white/10 pt-6 flex flex-wrap justify-between items-center gap-4 z-10">
                <p className="text-xs text-[#F5F0E8]/40">
                  © 2026 MILA. Tous droits réservés.
                </p>
                {/* <div className="flex gap-4 text-xs text-[#F5F0E8]/60">
                  <a href="/front/programme" onClick={() => setOpen(false)} className="hover:text-white transition-colors">Programme</a>
                  <span>•</span>
                  <a href="/front/inscription" onClick={() => setOpen(false)} className="hover:text-white transition-colors text-[#E8520A] font-bold">Inscription</a>
                  <span className="md:hidden">•</span>
                  <a href="/admin/login" onClick={() => setOpen(false)} className="md:hidden hover:text-white transition-colors">Admin</a>
                </div> */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}