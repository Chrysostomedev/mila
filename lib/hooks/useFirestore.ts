// lib/hooks/useFirestore.ts
// Couche 4 — Hook générique : lire une liste depuis n'importe quel service
// Gère loading / error / refetch proprement
// Usage : Client Components uniquement ("use client")
"use client"

import { useEffect, useState, useCallback } from "react"

interface UseFirestoreReturn<T> {
  data:    T[]
  loading: boolean
  error:   string | null
  refetch: () => void
}

// queryFn = n'importe quelle fonction async qui retourne T[]
// ex: () => getAllPhotos()  |  () => getActivitesPubliees()
export function useFirestore<T extends { id: string }>(
  queryFn: () => Promise<T[]>
): UseFirestoreReturn<T> {
  const [data, setData]       = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)
  const [tick, setTick]       = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    queryFn()
      .then(results => {
        if (!cancelled) {
          setData(results)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message ?? "Erreur de chargement")
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  // tick change quand refetch() est appelé → relance le useEffect
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const refetch = useCallback(() => setTick(t => t + 1), [])

  return { data, loading, error, refetch }
}

// ── Version single document (pour auteurHonneur, config...) ───────────────────
interface UseFirestoreDocReturn<T> {
  data:    T | null
  loading: boolean
  error:   string | null
  refetch: () => void
}

export function useFirestoreDoc<T>(
  queryFn: () => Promise<T | null>
): UseFirestoreDocReturn<T> {
  const [data, setData]       = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)
  const [tick, setTick]       = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    queryFn()
      .then(result => {
        if (!cancelled) {
          setData(result)
          setLoading(false)
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message ?? "Erreur de chargement")
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const refetch = useCallback(() => setTick(t => t + 1), [])

  return { data, loading, error, refetch }
}