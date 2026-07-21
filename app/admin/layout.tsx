// app/admin/layout.tsx
// Layout admin existant conservé à 100% — localStorage → Firebase Auth
"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Sidebar from '../../components/admin/layout/sidebar';
import Navbar from '../../components/admin/layout/navbar';
import { AuthProvider, useAuthContext } from '@/lib/context/AuthContext';
import { logoutAction } from '@/lib/actions/auth';

// Shell interne qui consomme le contexte Auth
function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const router    = useRouter();
  const { isAuthenticated, loading, signOut } = useAuthContext();
  const [isSidebarOpen, setIsSidebarOpen]     = useState(false);

  const isLoginRoute = pathname === '/admin/login';

  useEffect(() => {
    // Fermer sidebar sur changement de page mobile
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (loading) return;
    // Si pas connecté et pas sur /login → rediriger
    if (!isAuthenticated && !isLoginRoute) {
      router.push(`/admin/login?from=${pathname}`);
    }
    // Si connecté et sur /login → rediriger vers dashboard
    if (isAuthenticated && isLoginRoute) {
      router.push('/admin/dashboard');
    }
  }, [isAuthenticated, loading, isLoginRoute, pathname, router]);

  // Spinner pendant la vérification de session Firebase
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#e8520a] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-mono tracking-widest text-[#5c5c5c] uppercase">Chargement...</p>
        </div>
      </div>
    );
  }

  // Page login : rendu propre sans sidebar/navbar
  if (isLoginRoute) {
    return <>{children}</>;
  }

  // Pas encore redirigé (évite le flash)
  if (!isAuthenticated) return null;

  // Shell principal admin avec sidebar + navbar
  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#0d0d0d] flex relative overflow-x-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Backdrop mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex-grow md:ml-64 flex flex-col min-h-screen w-full transition-all duration-300">
        {/* Navbar reçoit onLogout pour déclencher la déconnexion Firebase */}
        <Navbar
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onLogout={async () => {
            await signOut();          // Déconnexion Firebase côté client
            await logoutAction();     // Supprime le cookie de session + redirect
          }}
        />
        <main className="flex-grow p-4 sm:p-8">
          {children}
        </main>
        <footer className="py-4 px-8 border-t border-black/[.04] text-[10px] font-mono text-[#5c5c5c] bg-white flex flex-col sm:flex-row justify-between gap-2">
          <span>ESPACE D'ORGANISATION MILA #9</span>
          <span>© MILA 2026 — TOUS DROITS RÉSERVÉS</span>
        </footer>
      </div>
    </div>
  );
}

// Layout racine : injecte AuthProvider autour du shell
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminShell>{children}</AdminShell>
    </AuthProvider>
  );
}