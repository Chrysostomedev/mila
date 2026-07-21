"use server";

import { adminAuth } from "../firebase/admin";

export async function createAdminUserAction(email: string, nom: string, role: string) {
  try {
    if (!email) {
      throw new Error("L'email est requis pour créer un accès.");
    }

    // 1. Create the user in Firebase Auth with a default password
    const userRecord = await adminAuth.createUser({
      email: email,
      emailVerified: false,
      password: "Mila2026!",
      displayName: nom,
      disabled: false,
    });

    // 2. Set custom user claims to define their role (optional but good practice)
    await adminAuth.setCustomUserClaims(userRecord.uid, { admin: true, role: role });

    return { success: true, uid: userRecord.uid, email: userRecord.email };
  } catch (error: any) {
    console.error("Error creating new user:", error);
    return { success: false, error: error.message };
  }
}
