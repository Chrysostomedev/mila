// lib/hooks/useRealtime.ts
// Couche 4 — Hook temps réel via onSnapshot (Firestore live updates)
// Utilisé : dashboard admin (nouvelles inscriptions sans F5)
//           NotificationsPanel (badge en temps réel)
// Usage : Client Components uniquement ("use client")
"use client"

import { useEffect, useState } from "react"
import {
  collection, query, onSnapshot,
  QueryConstraint, limit, DocumentData
} from "firebase/firestore"
import db from "@/lib/firebase/db"

interface UseRealtimeReturn<T> {
  data:    T[]
  loading: boolean
  error:   string | null
}

// collectionName : nom de la collection Firestore ex: "inscrits", "galerie"
// constraints    : array de contraintes Firestore ex: [orderBy("created_at", "desc")]
// maxResults     : limite de documents récupérés (défaut : 10)
export function useRealtime<T extends { id: string }>(
  collectionName: string,
  constraints: QueryConstraint[] = [],
  maxResults: number = 10
): UseRealtimeReturn<T> {
  const [data, setData]       = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    const q = query(
      collection(db, collectionName),
      ...constraints,
      limit(maxResults)
    )

    // onSnapshot : s'abonne aux changements en temps réel
    // Se déclenche immédiatement au montage, puis à chaque écriture Firestore
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const results = snap.docs.map(d => ({ id: d.id, ...d.data() } as T))
        setData(results)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    // Cleanup : se désabonner quand le composant démonte (évite les fuites mémoire)
    return () => unsubscribe()

  // On ne recrée le listener que si la collection ou le nombre max changent
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionName, maxResults])

  return { data, loading, error }
}

// ─── Exemple d'utilisation dans le dashboard ──────────────────────────────────
//
// import { useRealtime } from "@/lib/hooks/useRealtime"
// import { orderBy }     from "firebase/firestore"
// import type { Inscrit } from "@/lib/types"
//
// const { data: derniersInscrits, loading } = useRealtime<Inscrit>(
//   "inscrits",
//   [orderBy("created_at", "desc")],
//   10
// )