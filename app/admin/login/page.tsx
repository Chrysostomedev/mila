// app/admin/login/page.tsx
// UI existante conservée à 100% — logique localStorage → Firebase Auth
"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShieldAlert, KeyRound, Mail } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';
import { getIdToken } from 'firebase/auth';
import { loginAction } from '@/lib/actions/auth';
import auth from '@/lib/firebase/auth';

export default function AdminLoginPage() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const from         = searchParams.get('from') ?? '/admin/dashboard';

  const { signIn, authError, clearError, isAuthenticated, loading } = useAuthContext();

  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');

  // Si déjà connecté → redirect direct
  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push(from);
    }
  }, [isAuthenticated, loading, from, router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    clearError();
    setSubmitting(true);

    try {
      // 1. Firebase Auth côté client
      await signIn(email, password);

      // 2. Créer le cookie de session httpOnly via Server Action
      const currentUser = auth.currentUser;
      if (currentUser) {
        const idToken = await getIdToken(currentUser);
        const data    = new FormData();
        data.append('idToken', idToken);
        await loginAction(data);
      }

      router.push(from);
    } catch {
      // authError est géré par useAuthContext — message déjà traduit en français
      setSubmitting(false);
    }
  }

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e8520a]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1b6b3a]/5 rounded-full blur-3xl -z-10" />

      {/* Asymmetric Artistic Card */}
      <div className="w-full max-w-4xl grid md:grid-cols-[1.1fr_1fr] bg-white rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] overflow-hidden">

        {/* Left branding panel */}
        <div className="bg-[#0d0d0d] p-12 text-[#f5f0e8] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_80%)]" />

          <div>
            <div className="badge-honneur badge-orange">MILA Espace Privé</div>
            <h2 className="text-4xl font-black font-display uppercase tracking-wider mt-8 leading-none">
              Console <br />
              <span className="text-[#e8520a]">Organisateur</span>
            </h2>
            <p className="mt-4 text-xs text-[#a8a8a8] leading-relaxed max-w-xs font-body">
              Accédez aux statistiques de l'événement, gérez la liste des invités,
              éditez le catalogue et suivez les inscriptions.
            </p>
          </div>

          <div className="space-y-4">
            <div className="mila-stripe h-2 w-24 rounded" />
            <div className="text-[10px] font-mono text-[#a8a8a8] uppercase tracking-wider">
              Accès sécurisé Firebase Auth
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="p-12 flex flex-col justify-center">
          <h3 className="text-2xl font-bold font-display uppercase tracking-wide text-[#0d0d0d]">
            Connexion
          </h3>
          <p className="text-xs text-[#5c5c5c] mt-1 font-body">
            Entrez vos paramètres de sécurité pour continuer.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            {/* Erreur Firebase traduite */}
            {authError && (
              <div className="p-3.5 bg-red-50 border-l-2 border-red-500 rounded-xl flex items-start gap-2.5 text-xs text-red-700">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-500" />
                <p className="font-body leading-normal">{authError}</p>
              </div>
            )}

            {/* Email — remplace "username" */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c5c5c]" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@mila-festival.ci"
                  className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none transition focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-[#5c5c5c] block">
                Mot de passe
              </label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c5c5c]" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-black/[.08] bg-[#f5f0e8]/50 focus:bg-white outline-none transition focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-[#0d0d0d] hover:bg-[#e8520a] text-white rounded-2xl font-display font-semibold text-xs tracking-widest uppercase transition duration-300 shadow-lg hover:shadow-[#e8520a]/20 disabled:opacity-50 disabled:hover:bg-[#0d0d0d]"
            >
              {submitting ? 'Authentification…' : 'Se Connecter'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}