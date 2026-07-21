// test-login.mjs — à la racine du projet
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const app  = initializeApp({ 
  apiKey: "REMPLACE_PAR_TA_CLE",
  authDomain: "mila-festival.firebaseapp.com",
  projectId: "mila-festival"
});
const auth = getAuth(app);

signInWithEmailAndPassword(auth, "admin@mila.ci", "MilaAdmin2026!")
  .then(u => console.log("✅ Login OK — UID:", u.user.uid))
  .catch(e => console.error("❌", e.code, e.message));