// lib/actions/auth.ts
// Couche 6 — Server Actions : login / logout avec cookie de session httpOnly
// "use server" = s'exécute UNIQUEMENT côté serveur Next.js
"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

// ── Login : crée le cookie de session après auth Firebase côté client ─────────
// Flow complet :
// 1. Page /admin/login fait signInWithEmailAndPassword (Firebase client SDK)
// 2. Récupère le idToken Firebase
// 3. Envoie le idToken à cette Server Action
// 4. On stocke le token dans un cookie httpOnly sécurisé
// 5. redirect() vers /admin/dashboard
export async function loginAction(formData: FormData) {
  const idToken = formData.get("idToken") as string

  if (!idToken) {
    throw new Error("Token manquant")
  }

  // TODO production : vérifier le token avec Firebase Admin SDK
  // import { adminAuth } from "@/lib/firebase/admin"
  // const decoded = await adminAuth.verifyIdToken(idToken)
  // if (!decoded) throw new Error("Token invalide")

  const cookieStore = await cookies()
  cookieStore.set("mila_session", idToken, {
    httpOnly: true,                                      // inaccessible au JS client
    secure:   process.env.NODE_ENV === "production",     // HTTPS en prod uniquement
    sameSite: "lax",                                     // protection CSRF
    maxAge:   60 * 60 * 24 * 7,                         // 7 jours en secondes
    path:     "/",
  })

  redirect("/admin/dashboard")
}

// ── Logout : supprime le cookie et redirige vers login ────────────────────────
export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete("mila_session")
  redirect("/admin/login")
}

// ── Vérifier si une session est active (utilisable dans les Server Components) ─
export async function getSession(): Promise<string | null> {
  const cookieStore = await cookies()
  const session     = cookieStore.get("mila_session")
  return session?.value ?? null
}