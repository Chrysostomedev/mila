"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Users, BookOpen, ShieldCheck, LogOut, BookMarked } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/inscrits', label: 'Inscriptions', icon: Users },
    { href: '/admin/livres', label: 'Livres Exposés', icon: BookOpen },
    { href: '/admin/roles', label: 'Rôles & Equipe', icon: ShieldCheck },
  ];

  function handleLogout() {
    // Clear admin auth session
    localStorage.removeItem('mila_admin_auth');
    router.push('/admin/login');
  }

  return (
    <aside className="w-64 bg-[#0d0d0d] text-[#f5f0e8] flex flex-col h-screen fixed left-0 top-0 border-r border-white/10">
      {/* Brand Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div>
          <span className="text-2xl font-black uppercase tracking-[0.25em] text-[#e8520a]">MILA</span>
          <span className="text-xs block text-[#a8a8a8] font-mono tracking-wider uppercase mt-1">Espace Admin</span>
        </div>
      </div>

      {/* Decorative Stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#e8520a] via-[#1b6b3a] to-[#c8940a]" />

      {/* Navigation */}
      <nav className="flex-grow p-4 space-y-2 mt-6">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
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
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-display text-sm tracking-wider uppercase text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
