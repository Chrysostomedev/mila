"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Users, BookOpen, ShieldCheck, LogOut, BookMarked, Flag, Calendar, Star } from 'lucide-react';
import { useState } from 'react';
import ConfirmModal from '../data/ConfirmModal';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const links = [
    { href: '/admin/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { href: '/admin/programme', label: 'Programme', icon: Calendar },
    // { href: '/admin/inscrits', label: 'Inscriptions', icon: Users },
    { href: '/admin/invites',      label: 'Invités ', icon: Users },
    { href: '/admin/galerie',      label: 'Galerie', icon: BookMarked },
    { href: '/admin/partenaires',  label: 'Partenaires', icon: Users },
    { href: '/admin/livres', label: 'Livres Exposés', icon: BookOpen },
    { href: '/admin/pays-invites', label: 'Pays invité', icon: Flag },
    { href: '/admin/auteur-honneur', label: 'Auteur Honneur', icon: Star },
    { href: '/admin/roles', label: 'Rôles & Equipe', icon: ShieldCheck },
    
  ];

  function handleLogout() {
    // Clear admin auth session
    localStorage.removeItem('mila_admin_auth');
    router.push('/admin/login');
  }

  return (
    <>
      <aside className={`w-64 bg-[#0d0d0d] text-[#f5f0e8] flex flex-col h-screen fixed left-0 top-0 border-r border-white/10 z-50 transition-transform duration-300 md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
      {/* Brand Header */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 relative overflow-hidden rounded-lg bg-white flex items-center justify-center p-0.5 shrink-0">
            <Image
              src="/img/logo.jpeg"
              alt="MILA Logo"
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="text-lg font-black uppercase tracking-[0.1em] text-[#e8520a] block leading-none">MILA</span>
            <span className="text-[9px] block text-[#a8a8a8] font-mono tracking-widest uppercase mt-1 leading-none">Espace Admin</span>
          </div>
        </div>
        {/* Close button — mobile only */}
        <button
          onClick={onClose}
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-[#a8a8a8] hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Fermer le menu"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Decorative Stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#e8520a] via-[#1b6b3a] to-[#c8940a]" />

      {/* Navigation */}
      <nav className="flex-grow p-4 space-y-2 mt-6 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm tracking-wider uppercase transition-all duration-200 ${
                isActive
                  ? 'bg-[#e8520a] text-white shadow-lg shadow-[#e8520a]/20'
                  : 'text-[#a8a8a8] hover:bg-white/5 hover:text-[#f5f0e8]'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-display text-sm tracking-wider uppercase text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          Déconnexion
        </button>
      </div>

      </aside>

      <ConfirmModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
        variant="warning"
        title="Déconnexion"
        message="Voulez-vous vraiment quitter l'espace d'administration ?"
        confirmLabel="Se Déconnecter"
      />
    </>
  );
}
