// lib/firebase/db.ts
// Couche 1 — Instance Firestore unique, importée par tous les services

import { getFirestore, Firestore } from "firebase/firestore"
import app from "./config"

const db: Firestore = getFirestore(app)

export default db