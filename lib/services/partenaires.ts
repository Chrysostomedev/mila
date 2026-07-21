// lib/services/partenaires.ts
// Couche 3 — Partenaires du MILA
// Alimente : PartnersCarousel homepage, /front/partenaires, /admin/partenaires

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Partenaire, CreatePartenaire } from "@/lib/types"

const COL = "partenaires"

export async function getPartenairesActifs(): Promise<Partenaire[]> {
  // where + orderBy sur champs différents = index composite requis
  // On filtre actif côté JS pour éviter l'index
  const q    = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() } as Partenaire))
    .filter(p => p.actif === true)
}

export async function getAllPartenaires(): Promise<Partenaire[]> {
  const q    = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Partenaire))
}

export async function createPartenaire(data: CreatePartenaire): Promise<string> {
  const ref = await addDoc(collection(db, COL), { ...data, created_at: serverTimestamp() })
  return ref.id
}

export async function updatePartenaire(
  id: string,
  data: Partial<Omit<Partenaire, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function togglePartenaire(id: string, actif: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { actif })
}

export async function deletePartenaire(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}