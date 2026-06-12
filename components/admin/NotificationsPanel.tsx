"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Bell, UserPlus, FileText, DollarSign, Mail } from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'user' | 'book' | 'payment' | 'message';
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'user',
    title: 'Nouvelle inscription VIP',
    desc: 'Jean-Luc Gnagbo a finalisé son inscription en formule VIP.',
    time: 'Il y a 12 min',
    read: false,
  },
  {
    id: 'n-2',
    type: 'book',
    title: 'Nouveau livre soumis',
    desc: 'L\'ouvrage "Vous, les ancêtres" de Bessora a été ajouté au catalogue.',
    time: 'Il y a 1h',
    read: false,
  },
  {
    id: 'n-3',
    type: 'payment',
    title: 'Paiement reçu (30 000 FCFA)',
    desc: 'Paiement mobile validé pour 3 Pass Standard.',
    time: 'Il y a 3h',
    read: true,
  },
  {
    id: 'n-4',
    type: 'message',
    title: 'Demande de partenariat',
    desc: 'Fondation Orange Côte d\'Ivoire souhaite convenir d\'un rendez-vous.',
    time: 'Il y a 1 jour',
    read: true,
  },
];

export default function NotificationsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    // Load or initialize
    const stored = localStorage.getItem('mila_admin_notifications');
    if (stored) {
      try {
        setNotifications(JSON.parse(stored));
      } catch {
        setNotifications(initialNotifications);
      }
    } else {
      setNotifications(initialNotifications);
      localStorage.setItem('mila_admin_notifications', JSON.stringify(initialNotifications));
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem('mila_admin_notifications', JSON.stringify(updated));
  };

  const clearAll = () => {
    setNotifications([]);
    localStorage.setItem('mila_admin_notifications', JSON.stringify([]));
  };

  const toggleRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: !n.read } : n);
    setNotifications(updated);
    localStorage.setItem('mila_admin_notifications', JSON.stringify(updated));
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'user':
        return <UserPlus className="w-4 h-4 text-blue-500" />;
      case 'book':
        return <FileText className="w-4 h-4 text-green-500" />;
      case 'payment':
        return <DollarSign className="w-4 h-4 text-amber-500" />;
      case 'message':
        return <Mail className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop blurring effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-black/8"
          >
            {/* Top decorative stripe */}
            <div
              className="h-[3px] shrink-0"
              style={{
                background: 'repeating-linear-gradient(90deg,#E8520A 0,#E8520A 8px,#0D0D0D 8px,#0D0D0D 16px)',
              }}
            />

            {/* Header */}
            <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between shrink-0 bg-[#F5F0E8]/30">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#E8520A]/10 rounded-lg">
                  <Bell className="w-5 h-5 text-[#E8520A]" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-black uppercase tracking-wide text-[#0D0D0D]">
                    Notifications
                  </h4>
                  <p className="text-[10px] text-[#5C5C5C] font-mono leading-none mt-1">
                    {notifications.filter(n => !n.read).length} non lues
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors"
                aria-label="Fermer"
              >
                <X className="w-4 h-4 text-[#0D0D0D]" />
              </button>
            </div>

            {/* Action Bar */}
            {notifications.length > 0 && (
              <div className="px-6 py-2 border-b border-black/5 bg-[#F5F0E8]/10 flex justify-between items-center text-[10px] font-bold uppercase tracking-wider shrink-0">
                <button
                  onClick={markAllAsRead}
                  className="text-[#E8520A] hover:text-[#C4400A] transition-colors"
                >
                  Tout marquer comme lu
                </button>
                <button
                  onClick={clearAll}
                  className="text-[#5C5C5C] hover:text-[#0D0D0D] transition-colors"
                >
                  Effacer tout
                </button>
              </div>
            )}

            {/* Notification items list */}
            <div className="flex-grow overflow-y-auto p-6 space-y-3">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
                  <Bell className="w-12 h-12 stroke-[1.2] mb-3 text-[#0D0D0D]" />
                  <p className="font-display text-sm font-bold uppercase tracking-wide">Aucune notification</p>
                  <p className="text-xs mt-1">Tout est calme sur votre tableau de bord.</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`relative p-4 rounded-xl border transition-all duration-200 group flex items-start gap-4.5 ${
                      n.read
                        ? 'bg-white border-black/8 hover:border-black/15'
                        : 'bg-[#E8520A]/[0.02] border-[#E8520A]/15 shadow-xs hover:border-[#E8520A]/30'
                    }`}
                  >
                    {/* Unread blue/orange dot indicator */}
                    {!n.read && (
                      <span className="absolute top-4 left-4 w-2 h-2 rounded-full bg-[#E8520A]" />
                    )}

                    {/* Icon container */}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      n.read ? 'bg-black/5' : 'bg-[#E8520A]/10'
                    } ${!n.read ? 'ml-3' : ''}`}>
                      {getIcon(n.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className={`text-xs font-bold leading-tight ${n.read ? 'text-[#0D0D0D]/80' : 'text-[#0D0D0D]'}`}>
                          {n.title}
                        </h5>
                        <span className="text-[9px] text-[#A8A8A8] whitespace-nowrap font-mono">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-[#5C5C5C] mt-1.5 leading-relaxed">
                        {n.desc}
                      </p>
                      
                      {/* Inner item actions */}
                      <div className="mt-3 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toggleRead(n.id)}
                          className="text-[9px] font-bold uppercase tracking-wider text-[#E8520A] flex items-center gap-1 hover:underline"
                        >
                          <Check className="w-3 h-3" />
                          {n.read ? 'Non lu' : 'Lu'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom info footer */}
            <div className="p-6 border-t border-black/8 bg-[#F5F0E8]/20 shrink-0 text-center text-[10px] text-[#A8A8A8] font-mono uppercase">
              Meeting International du Livre et des Arts — MILA
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
