"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Sidebar from '../../components/admin/layout/sidebar';
import Navbar from '../../components/admin/layout/navbar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isLoginRoute = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginRoute) {
      setAuthorized(true);
      return;
    }

    // Check localStorage auth token
    const auth = localStorage.getItem('mila_admin_auth');
    if (!auth) {
      router.push('/admin/login');
    } else {
      setAuthorized(true);
    }
  }, [pathname, isLoginRoute, router]);

  // Close sidebar on page change on mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  // Prevent layout flash before redirect
  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-mono tracking-widest text-[#5c5c5c] uppercase">Chargement...</p>
        </div>
      </div>
    );
  }

  // Render clean for login screen
  if (isLoginRoute) {
    return <>{children}</>;
  }

  // Main admin shell layout
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#0d0d0d] flex relative overflow-x-hidden">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Backdrop for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Panel Content */}
      <div className="flex-grow md:ml-64 flex flex-col min-h-screen w-full transition-all duration-300">
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-grow p-4 sm:p-8">
          {children}
        </main>
        {/* Foot decor */}
        <footer className="py-4 px-8 border-t border-black/[.04] text-[10px] font-mono text-[#5c5c5c] bg-white flex flex-col sm:flex-row justify-between gap-2">
          <span>ESPACE D'ORGANISATION MILA #9</span>
          <span>© MILA 2026 — TOUS DROITS RÉSERVÉS</span>
        </footer>
      </div>
    </div>
  );
}
