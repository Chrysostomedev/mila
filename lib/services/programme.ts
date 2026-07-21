// lib/services/programme.ts
// Filtre JS pour éviter les index composites Firestore

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where,
  serverTimestamp, Timestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Activite, CreateActivite, TypeActivite } from "@/lib/types"

const COL = "programme"

export async function getAllActivites(): Promise<Activite[]> {
  const q    = query(collection(db, COL), orderBy("date_debut", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Activite))
}

// Filtre publie en JS — évite l'index composite
export async function getActivitesPubliees(): Promise<Activite[]> {
  const all = await getAllActivites()
  return all.filter(a => a.publie === true)
}

export async function getActivitesByType(type: TypeActivite): Promise<Activite[]> {
  const all = await getAllActivites()
  return all.filter(a => a.publie === true && a.type === type)
}

export async function getActivitesParJour(): Promise<Record<string, Activite[]>> {
  const activites = await getActivitesPubliees()
  return activites.reduce((acc, a) => {
    const date = a.date_debut.toDate().toLocaleDateString("fr-FR", {
      weekday: "long", day: "numeric", month: "long"
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(a)
    return acc
  }, {} as Record<string, Activite[]>)
}

export async function getActivitesByIntervenant(roleId: string): Promise<Activite[]> {
  const all = await getAllActivites()
  return all.filter(a => a.publie && a.intervenants_ids.includes(roleId))
}

export async function getActivitesByDate(date: Date): Promise<Activite[]> {
  const all = await getAllActivites()
  return all.filter(a => {
    const d = a.date_debut.toDate()
    return d.toDateString() === date.toDateString()
  })
}

export async function getActiviteById(id: string): Promise<Activite | null> {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } as Activite : null
}

export async function createActivite(data: CreateActivite): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data, created_at: serverTimestamp(), updated_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateActivite(
  id: string, data: Partial<Omit<Activite, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), { ...data, updated_at: serverTimestamp() })
}

export async function togglePublication(id: string, publie: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { publie, updated_at: serverTimestamp() })
}

export async function addIntervenant(activiteId: string, roleId: string, roleNom: string): Promise<void> {
  const a = await getActiviteById(activiteId)
  if (!a) return
  await updateDoc(doc(db, COL, activiteId), {
    intervenants_ids:  [...new Set([...a.intervenants_ids,  roleId])],
    intervenants_noms: [...new Set([...a.intervenants_noms, roleNom])],
    updated_at: serverTimestamp(),
  })
}

export async function removeIntervenant(activiteId: string, roleId: string): Promise<void> {
  const a = await getActiviteById(activiteId)
  if (!a) return
  const idx = a.intervenants_ids.indexOf(roleId)
  await updateDoc(doc(db, COL, activiteId), {
    intervenants_ids:  a.intervenants_ids.filter(id => id !== roleId),
    intervenants_noms: a.intervenants_noms.filter((_, i) => i !== idx),
    updated_at: serverTimestamp(),
  })
}

export async function deleteActivite(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}

export async function getStatsProgramme() {
  const toutes   = await getAllActivites()
  const publiees = toutes.filter(a => a.publie)
  const parType  = toutes.reduce((acc, a) => {
    acc[a.type] = (acc[a.type] ?? 0) + 1
    return acc
  }, {} as Record<TypeActivite, number>)
  return { total: toutes.length, publiees: publiees.length, parType }
}