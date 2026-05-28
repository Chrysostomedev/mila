"use client";

import { usePathname } from 'next/navigation';
import { Bell, User, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [time, setTime] = useState('');

  // Determine current page label
  const getPageLabel = () => {
    if (pathname.includes('/admin/dashboard')) return 'Tableau de Bord';
    if (pathname.includes('/admin/inscrits')) return 'Gestion des Inscriptions';
    if (pathname.includes('/admin/livres')) return 'Catalogue des Livres';
    if (pathname.includes('/admin/roles')) return 'Rôles & Accès';
    return 'Administration';
  };

  useEffect(() => {
    setTime(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-black/[.06] flex items-center justify-between px-8 sticky top-0 z-30 shadow-sm">
      {/* Title */}
      <div>
        <h1 className="text-xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
          {getPageLabel()}
        </h1>
      </div>

      {/* Utilities */}
      <div className="flex items-center gap-6">
        {/* Local time indicator */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#5c5c5c] bg-[#f5f0e8] px-3 py-1.5 rounded-lg">
          <Clock className="w-3.5 h-3.5 text-[#e8520a]" />
          <span>{time}</span>
        </div>

        {/* Fake Notifications */}
        <button className="relative p-2 text-[#5c5c5c] hover:text-[#0d0d0d] hover:bg-[#f5f0e8] rounded-xl transition duration-200">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e8520a] rounded-full" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-black/[.08] pl-6">
          <div className="h-9 w-9 rounded-full bg-[#e8520a] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#e8520a]/20">
            A
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-[#0d0d0d] leading-none">Administrateur</p>
            <p className="text-[10px] text-[#5c5c5c] mt-1 font-mono leading-none">MILA #9</p>
          </div>
        </div>
      </div>
    </header>
  );
}
