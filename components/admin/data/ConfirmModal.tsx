"use client";

import { ReactNode, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string | ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'info';
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirmer l\'action',
  message = 'Êtes-vous sûr de vouloir continuer ? Cette action est irréversible.',
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  variant = 'danger',
}: ConfirmModalProps) {
  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Escape key closes modal
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const colors = {
    danger: {
      icon: 'bg-red-500/10 text-red-600',
      btn: 'bg-red-600 hover:bg-red-700 text-white',
      stripe: 'from-red-600 via-red-500 to-orange-500',
    },
    warning: {
      icon: 'bg-amber-500/10 text-amber-600',
      btn: 'bg-amber-600 hover:bg-amber-700 text-white',
      stripe: 'from-amber-600 via-amber-500 to-yellow-500',
    },
    info: {
      icon: 'bg-[#e8520a]/10 text-[#e8520a]',
      btn: 'bg-[#e8520a] hover:bg-[#c4400a] text-white',
      stripe: 'from-[#e8520a] via-[#1b6b3a] to-[#c8940a]',
    },
  };

  const c = colors[variant];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl border border-black/10 w-full max-w-md overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Stripe */}
        <div className={`h-[3px] bg-gradient-to-r ${c.stripe}`} />

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl ${c.icon} shrink-0`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#0d0d0d]">
                {title}
              </h3>
              <div className="text-xs text-[#5c5c5c] font-body leading-relaxed">
                {message}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-black/8 hover:bg-black/5 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5 text-[#5c5c5c]" />
            </button>
          </div>

          <div className="flex gap-3 justify-end pt-2 border-t border-black/5">
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-xs rounded-xl border border-black/[.08] hover:bg-[#f5f0e8]/40 font-semibold transition cursor-pointer"
            >
              {cancelLabel}
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`px-4 py-2.5 text-xs rounded-xl font-bold transition cursor-pointer shadow-md ${c.btn}`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
