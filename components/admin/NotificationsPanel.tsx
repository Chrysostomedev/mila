"use client";

import { useEffect } from 'react';

export default function NotificationsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose(); }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1" onClick={onClose} />
      <aside className="w-96 bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h4 className="font-bold">Notifications</h4>
          <button onClick={onClose} className="text-sm text-[#5c5c5c]">Fermer</button>
        </div>
        <div className="mt-4 space-y-4">
          <div className="rounded-lg bg-[#f5f0e8] p-3">Nouvelle inscription — John Doe</div>
          <div className="rounded-lg bg-[#f5f0e8] p-3">Nouvel auteur ajouté — Anzata Ouattara</div>
          <div className="rounded-lg bg-[#f5f0e8] p-3">Paiement reçu — 3 passes</div>
        </div>
      </aside>
    </div>
  );
}
