// lib/services/auteurHonneur.ts
// Couche 3 — Service pour l'auteure à l'honneur (document unique id: "current")
// Alimente : homepage AuteurHonneurSection + /admin/auteur-honneur

import {
  doc, getDoc, setDoc, updateDoc, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { AuteurHonneur, UpdateAuteurHonneur } from "@/lib/types"

const COL    = "auteur_honneur"
const DOC_ID = "current"

// ── Lire l'auteure à l'honneur ─────────────────────────────────────────────────
export async function getAuteurHonneur(): Promise<AuteurHonneur | null> {
  const snap = await getDoc(doc(db, COL, DOC_ID))
  if (!snap.exists()) return null
  return { id: "current", ...snap.data() } as AuteurHonneur
}

// ── Créer ou remplacer (setDoc + merge:true) ──────────────────────────────────
export async function setAuteurHonneur(data: UpdateAuteurHonneur): Promise<void> {
  await setDoc(
    doc(db, COL, DOC_ID),
    { ...data, updated_at: serverTimestamp() },
    { merge: true }
  )
}

// ── Mise à jour partielle ──────────────────────────────────────────────────────
export async function updateAuteurHonneur(
  data: Partial<UpdateAuteurHonneur>
): Promise<void> {
  await updateDoc(doc(db, COL, DOC_ID), {
    ...data,
    updated_at: serverTimestamp(),
  })
}

// ── Ajouter une entrée bibliographique ─────────────────────────────────────────
export async function addBibliographie(entry: {
  titre: string
  annee: number
  editeur: string
}): Promise<void> {
  const current = await getAuteurHonneur()
  const biblio  = current?.bibliographie ?? []
  await updateDoc(doc(db, COL, DOC_ID), {
    bibliographie: [...biblio, entry],
    updated_at:    serverTimestamp(),
  })
}

// ── Supprimer une entrée bibliographique par index ─────────────────────────────
export async function removeBibliographie(index: number): Promise<void> {
  const current = await getAuteurHonneur()
  if (!current) return
  const biblio = current.bibliographie.filter((_, i) => i !== index)
  await updateDoc(doc(db, COL, DOC_ID), {
    bibliographie: biblio,
    updated_at:    serverTimestamp(),
  })
}