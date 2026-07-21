// lib/services/livres.ts
// Couche 3 — Livres des auteurs
// Alimente : BooksShowcase homepage, /front/librairie, /admin/livres

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Livre, CreateLivre } from "@/lib/types"

const COL = "livres"

export async function getAllLivres(): Promise<Livre[]> {
  const q    = query(collection(db, COL), orderBy("created_at", "desc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

export async function getLivresFeatured(): Promise<Livre[]> {
  const q    = query(collection(db, COL), where("featured", "==", true))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

export async function getLivresByAuteur(auteur_id: string): Promise<Livre[]> {
  const q    = query(collection(db, COL), where("auteur_id", "==", auteur_id))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

export async function createLivre(data: CreateLivre): Promise<string> {
  const ref = await addDoc(collection(db, COL), { ...data, created_at: serverTimestamp() })
  return ref.id
}

export async function updateLivre(
  id: string,
  data: Partial<Omit<Livre, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function toggleFeatured(id: string, featured: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { featured })
}

export async function deleteLivre(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}