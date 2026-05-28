"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Sidebar from '../../components/admin/layout/sidebar';
import Navbar from '../../components/admin/layout/navbar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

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
    <div className="min-h-screen bg-[#f5f0e8] text-[#0d0d0d] flex">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Panel Content */}
      <div className="flex-grow ml-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow p-8">
          {children}
        </main>
        {/* Foot decor */}
        <footer className="py-4 px-8 border-t border-black/[.04] text-[10px] font-mono text-[#5c5c5c] bg-white flex justify-between">
          <span>ESPACE D'ORGANISATION MILA #9</span>
          <span>© MILA 2026 — TOUS DROITS RÉSERVÉS</span>
        </footer>
      </div>
    </div>
  );
}
