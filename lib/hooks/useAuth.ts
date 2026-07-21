// lib/hooks/useAuth.ts
// Couche 4 — Hook React : état de connexion admin en temps réel
// Usage : Client Components uniquement ("use client")
"use client"

import { useEffect, useState } from "react"
import { onAuthStateChanged, User } from "firebase/auth"
import auth from "@/lib/firebase/auth"

interface UseAuthReturn {
  user:            User | null
  loading:         boolean
  isAuthenticated: boolean
}

export function useAuth(): UseAuthReturn {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // onAuthStateChanged = listener Firebase qui se déclenche à chaque
    // changement de session (connexion, déconnexion, expiration token)
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    // Cleanup : détacher le listener quand le composant démonte
    return () => unsubscribe()
  }, [])

  return {
    user,
    loading,
    isAuthenticated: !!user,
  }
}