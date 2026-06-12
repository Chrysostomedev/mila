"use client";

import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface RightDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function RightDrawer({ isOpen, onClose, title, children }: RightDrawerProps) {
  // Prevent page scroll when drawer is open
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

  return (
    <>
      {/* Dark backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-over Panel */}
      <div
        className={`fixed right-0 top-0 bottom-0 h-full w-full sm:max-w-xl bg-white border-l border-black/[.08] shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-black/[.06] flex items-center justify-between bg-[#f5f0e8]/30">
          <div>
            <h2 className="text-xl font-bold font-display uppercase tracking-wider text-[#0d0d0d]">
              {title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#5c5c5c] hover:text-black hover:bg-black/[.04] rounded-full transition duration-150"
            title="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6 font-body">
          {children}
        </div>
      </div>
    </>
  );
}
