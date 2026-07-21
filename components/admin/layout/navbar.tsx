"use client";

import { usePathname, useRouter } from 'next/navigation';
import { Bell, User, Clock, Menu, LogOut, Settings, UserCircle } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NotificationsPanel from '../NotificationsPanel';
import ConfirmModal from '../data/ConfirmModal';

interface NavbarProps {
  onToggleSidebar?: () => void;
  onLogout?: () => void;
}

export default function Navbar({ onToggleSidebar, onLogout }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [time, setTime] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Determine current page label
  const getPageLabel = () => {
    if (pathname.includes('/admin/dashboard')) return 'Tableau de Bord';
    if (pathname.includes('/admin/inscrits')) return 'Gestion des Inscriptions';
    if (pathname.includes('/admin/livres')) return 'Catalogue des Livres';
    if (pathname.includes('/admin/roles')) return 'Rôles & Accès';
    if (pathname.includes('/admin/programme')) return 'Programme MILA';
    if (pathname.includes('/admin/galerie')) return 'Galerie Rétrospective';
    if (pathname.includes('/admin/partenaires')) return 'Partenaires & Sponsors';
    if (pathname.includes('/admin/pays-invites')) return 'Pays Invité';
    if (pathname.includes('/admin/auteur-honneur')) return 'Auteur à l\'Honneur';
    return 'Administration';
  };

  // Update clock
  useEffect(() => {
    setTime(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Update unread count from localStorage
  const updateUnreadCount = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('mila_admin_notifications');
      if (stored) {
        try {
          const list = JSON.parse(stored);
          setUnreadCount(list.filter((n: any) => !n.read).length);
        } catch {
          setUnreadCount(2);
        }
      } else {
        setUnreadCount(2);
      }
    }
  };

  useEffect(() => {
    updateUnreadCount();
    // Poll notifications every 5 seconds to keep synced
    const interval = setInterval(updateUnreadCount, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle click outside for profile dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.removeItem('mila_admin_auth');
      router.push('/admin/login');
    }
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-black/[.06] flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30 shadow-xs">
        {/* Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 -ml-2 text-[#5c5c5c] hover:text-[#0d0d0d] hover:bg-[#f5f0e8] rounded-xl transition md:hidden"
            title="Menu"
          >
            <Menu className="w-5 h-5 shrink-0" />
          </button>
          <h1 className="text-sm sm:text-xl font-bold font-display uppercase tracking-wider text-[#0d0d0d] truncate">
            {getPageLabel()}
          </h1>
        </div>

        {/* Utilities */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Local time indicator */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#5c5c5c] bg-[#f5f0e8] px-3 py-1.5 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-[#e8520a]" />
            <span>{time}</span>
          </div>

          {/* Interactive Notifications Trigger */}
          <button 
            onClick={() => {
              setNotifOpen(true);
              // Optimistically update count
              setTimeout(updateUnreadCount, 200);
            }}
            className="relative p-2 text-[#5c5c5c] hover:text-[#0d0d0d] hover:bg-[#f5f0e8] rounded-xl transition duration-200 cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4.5 h-4.5 bg-[#e8520a] text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Interactive Profile Dropdown Wrapper */}
          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-3 border-l border-black/[.08] pl-4 sm:pl-6 cursor-pointer hover:opacity-90 group transition-all"
            >
              <div className="h-9 w-9 rounded-full bg-[#e8520a] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#e8520a]/20 group-hover:scale-105 transition-transform duration-250">
                A
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#0d0d0d] leading-none group-hover:text-[#E8520A] transition-colors">Administrateur</p>
                <p className="text-[10px] text-[#5c5c5c] mt-1 font-mono leading-none">MILA #9</p>
              </div>
            </button>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-56 bg-white border border-black/8 rounded-xl shadow-xl py-2 z-40 overflow-hidden"
                >
                  <div className="px-4 py-2.5 border-b border-black/5 bg-[#F5F0E8]/20">
                    <p className="text-xs font-bold text-[#0d0d0d]">Secrétariat MILA</p>
                    <p className="text-[10px] text-[#5C5C5C] font-mono mt-0.5 truncate">admin@mila.ci</p>
                  </div>

                  <div className="p-1">
                    <a
                      href="#profile"
                      onClick={(e) => { e.preventDefault(); setProfileOpen(false); alert('Fonctionnalité Profil en cours de développement.'); }}
                      className="flex items-center gap-2 px-3 py-2 text-xs text-[#0d0d0d] hover:bg-[#F5F0E8] rounded-lg transition-colors font-medium"
                    >
                      <UserCircle className="w-4 h-4 text-[#5c5c5c]" />
                      Mon Profil
                    </a>
                    <a
                      href="#settings"
                      onClick={(e) => { e.preventDefault(); setProfileOpen(false); alert('Paramètres système indisponibles.'); }}
                      className="flex items-center gap-2 px-3 py-2 text-xs text-[#0d0d0d] hover:bg-[#F5F0E8] rounded-lg transition-colors font-medium"
                    >
                      <Settings className="w-4 h-4 text-[#5c5c5c]" />
                      Paramètres
                    </a>
                  </div>

                  <div className="border-t border-black/5 p-1 mt-1">
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        setShowLogoutConfirm(true);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#E8520A] hover:bg-[#E8520A]/5 rounded-lg transition-colors font-bold text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Se Déconnecter
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Notifications Drawer slide-over */}
      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />

      {/* Logout Confirm Modal */}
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
