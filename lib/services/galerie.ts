// lib/services/galerie.ts
// Toutes les queries with/orderBy sur champs différents → filtre JS pour éviter les index composites

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where,
  serverTimestamp, writeBatch
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { PhotoGalerie, CreatePhotoGalerie, CategoriePhoto } from "@/lib/types"

const COL = "galerie"

// Toutes les photos triées — filtre publie en JS
export async function getAllPhotos(): Promise<PhotoGalerie[]> {
  const q    = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PhotoGalerie))
}

// Photos publiées — filtre JS pour éviter l'index composite
export async function getPhotosPubliees(): Promise<PhotoGalerie[]> {
  const all = await getAllPhotos()
  return all.filter(p => p.publie === true)
}

export async function getPhotosByEdition(edition: string): Promise<PhotoGalerie[]> {
  const all = await getAllPhotos()
  return all.filter(p => p.publie === true && p.edition === edition)
}

export async function getPhotosByCategorie(categorie: CategoriePhoto): Promise<PhotoGalerie[]> {
  const all = await getAllPhotos()
  return all.filter(p => p.publie === true && p.categorie === categorie)
}

export async function getEditionsDisponibles(): Promise<string[]> {
  const photos = await getPhotosPubliees()
  return [...new Set(photos.map(p => p.edition))].sort()
}

export async function createPhoto(data: CreatePhotoGalerie): Promise<string> {
  const ref = await addDoc(collection(db, COL), { ...data, created_at: serverTimestamp() })
  return ref.id
}

export async function createPhotos(photos: CreatePhotoGalerie[]): Promise<string[]> {
  const ids: string[] = []
  for (const photo of photos) { ids.push(await createPhoto(photo)) }
  return ids
}

export async function updatePhoto(
  id: string, data: Partial<Omit<PhotoGalerie, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function togglePhotoPublication(id: string, publie: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { publie })
}

export async function toggleEditionPublication(edition: string, publie: boolean): Promise<void> {
  const q    = query(collection(db, COL), where("edition", "==", edition))
  const snap = await getDocs(q)
  const batch = writeBatch(db)
  snap.docs.forEach(d => batch.update(d.ref, { publie }))
  await batch.commit()
}

export async function updateOrdrePhoto(id: string, ordre: number): Promise<void> {
  await updateDoc(doc(db, COL, id), { ordre })
}

export async function reorderPhotos(items: { id: string; ordre: number }[]): Promise<void> {
  const batch = writeBatch(db)
  items.forEach(({ id, ordre }) => batch.update(doc(db, COL, id), { ordre }))
  await batch.commit()
}

export async function deletePhoto(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}