// lib/firebase/test-connection.ts
// Script de vérification rapide — à exécuter APRÈS avoir rempli .env.local
// Usage : npx ts-node lib/firebase/test-connection.ts
// OU : importez testFirebaseConnection() dans une page admin temporaire

import { collection, getDocs } from "firebase/firestore"
import db from "./db"
import auth from "./auth"

export async function testFirebaseConnection(): Promise<{
  firestore: boolean
  auth: boolean
  error?: string
}> {
  try {
    // Test Firestore : lire une collection vide (ne plante pas si vide)
    await getDocs(collection(db, "_test_connection"))
    console.log("✅ Firestore connecté")

    // Test Auth : vérifier que l'instance est prête
    const currentUser = auth.currentUser
    console.log("✅ Firebase Auth prêt — utilisateur connecté :", currentUser?.email ?? "aucun")

    return { firestore: true, auth: true }
  } catch (err: any) {
    console.error("❌ Erreur Firebase :", err.message)
    return { firestore: false, auth: false, error: err.message }
  }
}