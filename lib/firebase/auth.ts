// lib/firebase/auth.ts
// Couche 1 — Instance Auth, utilisée par hooks, contexte et Server Actions

import { getAuth, Auth } from "firebase/auth"
import app from "./config"

const auth: Auth = getAuth(app)

export default auth