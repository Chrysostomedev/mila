// lib/context/AuthContext.tsx
// Couche 5 — Provider React : état auth global pour tout le backoffice admin
// Wrap le layout /admin/* pour rendre user/signIn/signOut disponibles partout
"use client"

import {
  createContext, useContext, useEffect, useState, ReactNode
} from "react"
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  User,
  AuthError
} from "firebase/auth"
import auth from "@/lib/firebase/auth"

// ── Shape du contexte ──────────────────────────────────────────────────────────
interface AuthContextType {
  user:            User | null
  loading:         boolean
  isAuthenticated: boolean
  signIn:          (email: string, password: string) => Promise<void>
  signOut:         () => Promise<void>
  authError:       string | null
  clearError:      () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// ── Messages d'erreur Firebase traduits en français ────────────────────────────
function getAuthErrorMessage(code: string): string {
  const messages: Record<string, string> = {
    "auth/user-not-found":        "Aucun compte associé à cet email.",
    "auth/wrong-password":        "Mot de passe incorrect.",
    "auth/invalid-email":         "Adresse email invalide.",
    "auth/user-disabled":         "Ce compte a été désactivé.",
    "auth/too-many-requests":     "Trop de tentatives. Réessayez dans quelques minutes.",
    "auth/network-request-failed":"Erreur réseau. Vérifiez votre connexion.",
    "auth/invalid-credential":    "Email ou mot de passe incorrect.",
  }
  return messages[code] ?? "Une erreur est survenue. Veuillez réessayer."
}

// ── Provider ───────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]           = useState<User | null>(null)
  const [loading, setLoading]     = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    // Écoute les changements de session Firebase en temps réel
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  // ── Connexion ────────────────────────────────────────────────────────────────
  const signIn = async (email: string, password: string): Promise<void> => {
    setAuthError(null)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      // onAuthStateChanged mettra à jour user automatiquement
    } catch (err) {
      const authErr = err as AuthError
      setAuthError(getAuthErrorMessage(authErr.code))
      throw err // Re-throw pour que le composant appelant puisse réagir
    }
  }

  // ── Déconnexion ──────────────────────────────────────────────────────────────
  const signOut = async (): Promise<void> => {
    await firebaseSignOut(auth)
    // onAuthStateChanged mettra user à null automatiquement
  }

  const clearError = () => setAuthError(null)

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAuthenticated: !!user,
      signIn,
      signOut,
      authError,
      clearError,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// ── Hook consommateur ──────────────────────────────────────────────────────────
// Utilisé dans : Navbar admin, page login, pages protégées
export function useAuthContext(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuthContext() doit être utilisé à l'intérieur de <AuthProvider>")
  }
  return ctx
}