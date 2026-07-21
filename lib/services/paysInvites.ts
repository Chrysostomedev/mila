// lib/services/paysInvites.ts
// Couche 3 — Pays invités au MILA
// Alimente : /front/pays-invites + homepage section pays + /admin/pays-invites

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { PaysInvite, CreatePaysInvite } from "@/lib/types"

const COL = "pays_invites"

// ── Tous les pays (ordonnés) ───────────────────────────────────────────────────
// Utilisé : /front/pays-invites, /admin/pays-invites
export async function getAllPays(): Promise<PaysInvite[]> {
  const q    = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PaysInvite))
}

// ── Pays à l'honneur (section spéciale front) ──────────────────────────────────
// Retourne null si aucun pays n'est défini à l'honneur
export async function getPaysHonneur(): Promise<PaysInvite | null> {
  const q    = query(collection(db, COL), where("est_pays_honneur", "==", true))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() } as PaysInvite
}

// ── Un pays par id ─────────────────────────────────────────────────────────────
export async function getPaysById(id: string): Promise<PaysInvite | null> {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } as PaysInvite : null
}

// ── Pays par région ────────────────────────────────────────────────────────────
export async function getPaysByRegion(region: string): Promise<PaysInvite[]> {
  const q    = query(collection(db, COL), where("region", "==", region), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PaysInvite))
}

// ── Créer un pays ──────────────────────────────────────────────────────────────
export async function createPays(data: CreatePaysInvite): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
  return ref.id
}

// ── Mettre à jour un pays ──────────────────────────────────────────────────────
export async function updatePays(
  id: string,
  data: Partial<Omit<PaysInvite, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

// ── Définir le pays à l'honneur ────────────────────────────────────────────────
// Retire le statut de tous les pays, puis le donne au pays ciblé
export async function setPayshonneur(id: string): Promise<void> {
  const tous = await getAllPays()
  // Retirer le statut honneur de tous
  await Promise.all(
    tous.map(p => updateDoc(doc(db, COL, p.id), { est_pays_honneur: false }))
  )
  // Donner le statut au pays ciblé
  await updateDoc(doc(db, COL, id), { est_pays_honneur: true })
}

// ── Ajouter/retirer un auteur d'un pays ────────────────────────────────────────
export async function addAuteurToPays(paysId: string, auteurId: string): Promise<void> {
  const pays = await getPaysById(paysId)
  if (!pays) return
  const ids = Array.from(new Set([...pays.auteurs_ids, auteurId]))
  await updateDoc(doc(db, COL, paysId), { auteurs_ids: ids })
}

export async function removeAuteurFromPays(paysId: string, auteurId: string): Promise<void> {
  const pays = await getPaysById(paysId)
  if (!pays) return
  await updateDoc(doc(db, COL, paysId), {
    auteurs_ids: pays.auteurs_ids.filter(id => id !== auteurId),
  })
}

// ── Mettre à jour l'ordre d'affichage ─────────────────────────────────────────
export async function updateOrdre(id: string, ordre: number): Promise<void> {
  await updateDoc(doc(db, COL, id), { ordre })
}

// ── Supprimer un pays ──────────────────────────────────────────────────────────
export async function deletePays(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}