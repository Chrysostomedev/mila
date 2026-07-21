// middleware.ts — RACINE du projet (même niveau que /app et /lib)
// Protection de toutes les routes /admin/* sauf /admin/login
// S'exécute sur le Edge Runtime AVANT le rendu de la page

import { NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ── Routes admin uniquement ────────────────────────────────────────────────
  if (pathname.startsWith("/admin")) {

    // /admin/login est toujours accessible (sinon boucle infinie de redirections)
    if (pathname.startsWith("/admin/login")) {
      // Si déjà connecté et qu'on va sur /admin/login → rediriger vers le dashboard
      const session = request.cookies.get("mila_session")
      if (session?.value) {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url))
      }
      return NextResponse.next()
    }

    // ── Vérification de session ──────────────────────────────────────────────
    const session = request.cookies.get("mila_session")

    if (!session?.value) {
      // Pas de session → login avec l'URL d'origine en paramètre
      // Ex: /admin/galerie → /admin/login?from=/admin/galerie
      const loginUrl = new URL("/admin/login", request.url)
      loginUrl.searchParams.set("from", pathname)
      return NextResponse.redirect(loginUrl)
    }

    // TODO production : valider le token Firebase Admin ici
    // Nécessite firebase-admin et un Edge-compatible verifier
    // Pour l'instant : présence du cookie suffit en dev/staging

    // Ajouter les headers de sécurité sur les routes admin
    const response = NextResponse.next()
    response.headers.set("X-Frame-Options", "DENY")
    response.headers.set("X-Content-Type-Options", "nosniff")
    return response
  }

  return NextResponse.next()
}

// ── Matcher : le middleware ne s'exécute que sur /admin/* ─────────────────────
// Exclut _next/static, _next/image, favicon.ico pour les performances
export const config = {
  matcher: [
    "/admin/:path*",
  ],
}