// lib/services/auteurs.ts
// Couche 3 — Auteurs invités du MILA
// Alimente : /front/auteurs, /front/auteurs/[slug], /admin/auteurs

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Auteur, CreateAuteur } from "@/lib/types"

const COL = "auteurs"

export async function getAllAuteurs(): Promise<Auteur[]> {
  const q    = query(collection(db, COL), orderBy("nom", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Auteur))
}

export async function getAuteurById(id: string): Promise<Auteur | null> {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } as Auteur : null
}

export async function getAuteurBySlug(slug: string): Promise<Auteur | null> {
  const q    = query(collection(db, COL), where("slug", "==", slug))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() } as Auteur
}

export async function getAuteursByPays(pays_id: string): Promise<Auteur[]> {
  const q    = query(collection(db, COL), where("pays_id", "==", pays_id))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Auteur))
}

export async function createAuteur(data: CreateAuteur): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateAuteur(
  id: string,
  data: Partial<Omit<Auteur, "id">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), { ...data, updated_at: serverTimestamp() })
}

export async function deleteAuteur(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}

// Pour generateStaticParams dans /front/auteurs/[slug]/page.tsx
export async function getAllSlugs(): Promise<string[]> {
  const snap = await getDocs(collection(db, COL))
  return snap.docs.map(d => d.data().slug as string)
}