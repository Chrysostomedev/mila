// lib/services/roles.ts
// Couche 3 — Intervenants et rôles du MILA
// Alimente : /admin/roles, formulaire programme (liste intervenants)

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Role, CreateRole } from "@/lib/types"

const COL = "roles"

export async function getAllRoles(): Promise<Role[]> {
  const q    = query(collection(db, COL), orderBy("personne_nom", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Role))
}

export async function getRolesByType(type: Role["type"]): Promise<Role[]> {
  const q    = query(collection(db, COL), where("type", "==", type))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Role))
}

export async function createRole(data: CreateRole): Promise<string> {
  const ref = await addDoc(collection(db, COL), { ...data, created_at: serverTimestamp() })
  return ref.id
}

export async function updateRole(
  id: string,
  data: Partial<Omit<Role, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function updateStatutRole(id: string, statut: Role["statut"]): Promise<void> {
  await updateDoc(doc(db, COL, id), { statut })
}

export async function deleteRole(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}