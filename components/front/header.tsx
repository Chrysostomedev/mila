"use client";

import Link from 'next/link';
import { useState } from 'react';

const menuItems = [
//   { href: '/front/accueil',      label: 'Accueil'     },
  { href: '/front/programme',    label: 'Programme'   },
//   { href: '/front/inscription',  label: 'Inscription' },
  { href: '/front/actualites',   label: 'Actualités'  },
  { href: '/front/blog',         label: 'Blog'        },
  { href: '/front/auteurs',      label: 'Auteurs'     },
  { href: '/front/ecrivain',     label: 'Écrivain'    },
  { href: '/front/galerie',      label: 'Galerie'     },
  { href: '/front/partenaires',  label: 'Partenaires' },
  { href: '/front/pays-invites', label: 'Pays invité' },
  { href: '/front/prix',         label: 'Prix'        },
  
];

export default function FrontHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-black/8">
        {/* bande déco top */}
        <div
          className="h-[3px]"
          style={{
            background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
          }}
        />
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-8">
          {/* Logo */}
          <Link
            href="/front/accueil"
            className="font-display text-xl font-black uppercase tracking-[0.25em] text-[#0D0D0D] hover:text-[#E8520A] transition-colors"
          >
            MILA
            <span className="ml-1 text-[#E8520A]">#9</span>
          </Link>

          {/* Nav desktop — scrollable si nécessaire */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto max-w-[70%]">
            {menuItems.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="font-display text-[11px] font-semibold tracking-[.12em] uppercase
                  whitespace-nowrap px-3 py-1.5 text-[#0D0D0D]/70
                  hover:text-[#E8520A] hover:bg-[#E8520A]/8
                  rounded-[2px] transition-colors duration-200"
              >
                {m.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          
          <a  href="/front/inscription"
            className="hidden md:inline-flex font-display text-[11px] font-semibold tracking-[.12em]
              uppercase px-4 py-2 bg-[#E8520A] text-white rounded-[2px]
              hover:bg-[#C4400A] transition-colors shrink-0"
          >
            S'inscrire
          </a>

          {/* Burger mobile */}
          <button
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((s) => !s)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] shrink-0"
          >
            <span
              className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300 origin-center
                ${open ? 'rotate-45 translate-y-[7px]' : ''}`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300
                ${open ? 'opacity-0 scale-x-0' : ''}`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#0D0D0D] transition-all duration-300 origin-center
                ${open ? '-rotate-45 -translate-y-[7px]' : ''}`}
            />
          </button>
        </div>
      </header>

      {/* Overlay backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Drawer mobile — fond solide */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[280px] bg-[#F5F0E8]
          flex flex-col shadow-2xl transition-transform duration-300 ease-in-out md:hidden
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* bande déco */}
        <div
          className="h-[3px] shrink-0"
          style={{
            background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
          }}
        />

        {/* Header drawer */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/8 shrink-0">
          <span className="font-display text-lg font-black uppercase tracking-[.2em] text-[#0D0D0D]">
            MILA <span className="text-[#E8520A]">#9</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fermer le menu"
            className="w-8 h-8 flex items-center justify-center border border-black/15 rounded-[2px]
              hover:bg-black/5 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M1 1l12 12M13 1L1 13"/>
            </svg>
          </button>
        </div>

        {/* Liens */}
        <nav className="flex-1 overflow-y-auto px-4 py-3">
          {menuItems.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between
                font-display text-sm font-semibold tracking-[.1em] uppercase
                text-[#0D0D0D] px-2 py-3.5
                border-b border-black/8 last:border-0
                hover:text-[#E8520A] transition-colors duration-200"
            >
              {m.label}
              <span className="text-[#E8520A]/40 text-xs">→</span>
            </Link>
          ))}
        </nav>

        {/* CTA bas de drawer */}
        <div className="px-4 py-5 border-t border-black/8 shrink-0">
          
           <a href="/front/inscription"
            onClick={() => setOpen(false)}
            className="block w-full text-center font-display text-sm font-semibold
              tracking-[.1em] uppercase py-3.5 bg-[#E8520A] text-white
              rounded-[2px] hover:bg-[#C4400A] transition-colors"
          >
            S'inscrire →
          </a>
        </div>
      </aside>
    </>
  );
}