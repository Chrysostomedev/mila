// lib/firebase/storage.ts
// Couche 1 — Instance Storage pour photos galerie, logos partenaires, couvertures livres

import { getStorage, FirebaseStorage } from "firebase/storage"
import app from "./config"

const storage: FirebaseStorage = getStorage(app)

export default storage