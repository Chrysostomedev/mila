# MILA — Intégration Firebase
## README Technique Complet

> **Projet :** MILA #9 — Meeting International du Livre et des Arts Associés  
> **Stack :** Next.js 15 (App Router) · TypeScript · Firebase (Firestore + Auth + Storage)  
> **Ce document couvre :** installation, configuration, types, services, hooks, contexte,
> middleware, intégration page par page (front + admin), règles de sécurité, déploiement.

---

## Sommaire

1. [Prérequis & Installation](#1-prérequis--installation)
2. [Variables d'environnement](#2-variables-denvironnement)
3. [Structure des fichiers Firebase à créer](#3-structure-des-fichiers-firebase-à-créer)
4. [Couche 1 — Initialisation Firebase](#4-couche-1--initialisation-firebase)
   - [config.ts](#41-configts)
   - [db.ts](#42-dbts)
   - [auth.ts](#43-authts)
   - [storage.ts](#44-storagets)
5. [Couche 2 — Types TypeScript](#5-couche-2--types-typescript)
6. [Couche 3 — Services Firestore](#6-couche-3--services-firestore)
   - [inscrits.ts](#61-inscritsts)
   - [auteurs.ts](#62-auteursts)
   - [livres.ts](#63-livrests)
   - [partenaires.ts](#64-partenairesets)
   - [programme.ts](#65-programmets)
   - [galerie.ts](#66-galeriets)
   - [paysInvites.ts](#67-paysinvitests)
   - [roles.ts](#68-rolests)
   - [auteurHonneur.ts](#69-auteurhonneurts)
7. [Couche 4 — Hooks React](#7-couche-4--hooks-react)
   - [useAuth.ts](#71-useauthts)
   - [useFirestore.ts](#72-usefirestorets)
   - [useRealtime.ts](#73-userealtimets)
   - [useStorage.ts](#74-usestoragets)
8. [Couche 5 — Contexte Auth](#8-couche-5--contexte-auth)
9. [Couche 6 — Server Actions](#9-couche-6--server-actions)
   - [auth.ts (Server Action)](#91-authts-server-action)
   - [upload.ts (Server Action)](#92-uploadts-server-action)
10. [Middleware — Protection des routes admin](#10-middleware--protection-des-routes-admin)
11. [Intégration page par page — Front public](#11-intégration-page-par-page--front-public)
12. [Intégration page par page — Admin backoffice](#12-intégration-page-par-page--admin-backoffice)
13. [Intégration dans les composants front](#13-intégration-dans-les-composants-front)
14. [Règles de sécurité Firestore](#14-règles-de-sécurité-firestore)
15. [Règles de sécurité Storage](#15-règles-de-sécurité-storage)
16. [Ordre de migration depuis mockData.ts](#16-ordre-de-migration-depuis-mockdatats)
17. [Déploiement Vercel](#17-déploiement-vercel)

---

## 1. Prérequis & Installation

### Créer le projet Firebase (une seule fois, depuis la console web)

1. Aller sur [console.firebase.google.com](https://console.firebase.google.com)
2. Cliquer **Ajouter un projet** → nommer le projet `mila-festival`
3. Désactiver Google Analytics (optionnel pour commencer)
4. Une fois le projet créé, activer les 3 services suivants :

**Firestore Database**
- Menu latéral → Build → Firestore Database → Créer une base de données
- Choisir **Mode test** (autorise toutes les lectures/écritures pendant 30 jours)
- Région recommandée : `europe-west1` (Belgique, la plus proche d'Abidjan)

**Authentication**
- Menu latéral → Build → Authentication → Commencer
- Onglet Sign-in method → activer **Email/Password**

**Storage**
- Menu latéral → Build → Storage → Commencer
- Démarrer en **mode test**
- Même région que Firestore : `europe-west1`

**Enregistrer l'application web**
- Icône engrenage → Paramètres du projet → onglet Général → section "Vos applications"
- Cliquer l'icône `</>` (web) → donner un nom → **Enregistrer**
- Copier l'objet `firebaseConfig` affiché — il contient les 6 clés nécessaires

### Installer les packages dans le projet

```bash
# depuis la racine de mila/
npm install firebase
```

> `firebase-admin` n'est nécessaire que si tu utilises les Server Actions avec vérification
> de session côté serveur. Pour commencer, le SDK client Firebase suffit.

```bash
# optionnel — SDK Admin pour Server Actions sécurisées
npm install firebase-admin
```

---

## 2. Variables d'environnement

Créer le fichier `.env.local` à la racine du projet (`mila/.env.local`) :

```env
# ─── Firebase Client SDK (NEXT_PUBLIC_ = accessible côté navigateur) ───────────
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=mila-festival.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=mila-festival
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=mila-festival.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890

# ─── Firebase Admin SDK (sans NEXT_PUBLIC_ = côté serveur uniquement) ──────────
# Récupérer depuis : Console Firebase → Paramètres → Comptes de service → Générer une clé privée
FIREBASE_ADMIN_PROJECT_ID=mila-festival
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxx@mila-festival.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nXXXXX\n-----END PRIVATE KEY-----\n"
```

> **Règles importantes :**
> - `.env.local` est dans `.gitignore` par défaut avec Next.js — ne jamais committer ce fichier.
> - Les variables `NEXT_PUBLIC_` sont exposées dans le bundle JS côté client. C'est voulu
>   pour Firebase : les clés API Firebase ne sont pas des secrets (elles sont protégées par
>   les règles de sécurité Firestore/Storage, pas par la clé elle-même).
> - Les variables sans `NEXT_PUBLIC_` (Admin SDK) ne sont jamais envoyées au navigateur.
> - Après modification du `.env.local`, redémarrer le serveur de dev avec `npm run dev`.

---

## 3. Structure des fichiers Firebase à créer

Voici la totalité des fichiers à créer, organisés par couche d'abstraction.
Chaque couche dépend de la précédente — respecter l'ordre de création.

```
mila/
├── lib/
│   ├── firebase/
│   │   ├── config.ts           ← Couche 1 : initialisation de l'app Firebase
│   │   ├── db.ts               ← Couche 1 : export de l'instance Firestore
│   │   ├── auth.ts             ← Couche 1 : export de l'instance Auth
│   │   └── storage.ts          ← Couche 1 : export de l'instance Storage
│   │
│   ├── types/
│   │   └── index.ts            ← Couche 2 : interfaces TypeScript de toutes les entités
│   │
│   ├── services/               ← Couche 3 : fonctions CRUD par entité (appellent Firestore)
│   │   ├── inscrits.ts
│   │   ├── auteurs.ts
│   │   ├── livres.ts
│   │   ├── partenaires.ts
│   │   ├── programme.ts
│   │   ├── galerie.ts
│   │   ├── paysInvites.ts
│   │   ├── roles.ts
│   │   └── auteurHonneur.ts
│   │
│   ├── hooks/                  ← Couche 4 : hooks React (côté client uniquement)
│   │   ├── useAuth.ts          ← état de connexion de l'utilisateur admin
│   │   ├── useFirestore.ts     ← lecture générique d'une collection
│   │   ├── useRealtime.ts      ← abonnement onSnapshot (live updates)
│   │   └── useStorage.ts       ← upload de fichiers vers Firebase Storage
│   │
│   ├── context/
│   │   └── AuthContext.tsx     ← Couche 5 : Provider React pour l'auth globale
│   │
│   └── actions/
│       ├── auth.ts             ← Couche 6 : Server Actions login/logout/session
│       └── upload.ts           ← Couche 6 : Server Action upload sécurisé
│
└── middleware.ts               ← Protection des routes /admin/* (à la racine du projet)
```

---

## 4. Couche 1 — Initialisation Firebase

### 4.1 `config.ts`

Ce fichier est le point d'entrée unique de Firebase dans le projet. Il initialise l'app
une seule fois grâce au guard `getApps().length === 0` qui évite les doublons d'initialisation
en mode développement (Next.js recharge les modules plusieurs fois avec Fast Refresh).

```ts
// lib/firebase/config.ts

import { initializeApp, getApps, FirebaseApp } from "firebase/app"

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
}

// Évite la double initialisation en développement (Fast Refresh)
const app: FirebaseApp =
  getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApps()[0]

export default app
```

### 4.2 `db.ts`

Exporte l'instance Firestore. Tous les services importeront `db` depuis ce fichier.

```ts
// lib/firebase/db.ts

import { getFirestore, Firestore } from "firebase/firestore"
import app from "./config"

const db: Firestore = getFirestore(app)

export default db
```

### 4.3 `auth.ts`

Exporte l'instance Auth. Utilisée par les hooks, le contexte et les Server Actions.

```ts
// lib/firebase/auth.ts

import { getAuth, Auth } from "firebase/auth"
import app from "./config"

const auth: Auth = getAuth(app)

export default auth
```

### 4.4 `storage.ts`

Exporte l'instance Storage. Utilisée pour uploader les photos de galerie, logos partenaires,
couvertures de livres et photos d'auteurs.

```ts
// lib/firebase/storage.ts

import { getStorage, FirebaseStorage } from "firebase/storage"
import app from "./config"

const storage: FirebaseStorage = getStorage(app)

export default storage
```

---

## 5. Couche 2 — Types TypeScript

Ce fichier centralise toutes les interfaces. Chaque service et chaque page importe ses types
depuis ce fichier unique — jamais de types définis localement dans les composants.

```ts
// lib/types/index.ts

import { Timestamp } from "firebase/firestore"

// ─── Auteur ────────────────────────────────────────────────────────────────────
export interface Auteur {
  id: string
  nom: string
  prenom: string
  slug: string           // ex: "anzata-ouattara" — utilisé dans /front/auteurs/[slug]
  pays_id: string        // référence à la collection pays_invites
  biographie: string
  photo_url: string      // URL Firebase Storage
  genre_litteraire: string[]
  oeuvres: string[]      // titres de livres
  est_auteur_honneur: boolean
  created_at: Timestamp
  updated_at: Timestamp
}

// ─── Livre ─────────────────────────────────────────────────────────────────────
export interface Livre {
  id: string
  titre: string
  auteur_id: string      // référence à la collection auteurs
  auteur_nom: string     // dénormalisé pour éviter les jointures
  editeur: string
  annee: number
  isbn?: string
  couverture_url: string // URL Firebase Storage
  genre: string
  description: string
  featured: boolean      // mis en avant sur la homepage (BooksShowcase)
  created_at: Timestamp
}

// ─── Inscrit ───────────────────────────────────────────────────────────────────
export interface Inscrit {
  id: string
  nom: string
  prenom: string
  email: string
  telephone: string
  pays: string
  type_participation: "visiteur" | "auteur" | "professionnel" | "journaliste" | "staff"
  sessions_souhaitees: string[]
  besoins_speciaux?: string
  created_at: Timestamp
  statut: "en_attente" | "confirme" | "annule"
}

// ─── Partenaire ────────────────────────────────────────────────────────────────
export interface Partenaire {
  id: string
  nom: string
  logo_url: string       // URL Firebase Storage
  site_url: string
  categorie: "principal" | "media" | "institutionnel" | "soutien"
  ordre: number          // position dans le carousel et la page partenaires
  actif: boolean
  created_at: Timestamp
}

// ─── Pays invité ───────────────────────────────────────────────────────────────
export interface PaysInvite {
  id: string
  nom: string
  code_iso: string       // ex: "GA" pour le Gabon — utilisé pour les drapeaux emoji
  drapeau_url?: string   // URL Firebase Storage (optionnel si on utilise le code ISO)
  region: string         // ex: "Afrique centrale"
  focus_culturel: string // texte court de présentation
  est_pays_honneur: boolean
  auteurs_ids: string[]  // références aux auteurs représentant ce pays
  ordre: number
  created_at: Timestamp
}

// ─── Activité du programme ─────────────────────────────────────────────────────
export type TypeActivite =
  | "exposition"
  | "rencontre_professionnelle"
  | "panel"
  | "cafe_litteraire"
  | "distinction"
  | "activite_touristique"

export interface Activite {
  id: string
  titre: string
  type: TypeActivite
  description: string
  date_debut: Timestamp
  date_fin: Timestamp
  lieu: string
  intervenants_ids: string[]    // références à la collection roles
  intervenants_noms: string[]   // dénormalisé
  publie: boolean
  created_at: Timestamp
  updated_at: Timestamp
}

// ─── Photo de galerie ──────────────────────────────────────────────────────────
export interface PhotoGalerie {
  id: string
  url: string            // URL Firebase Storage
  legende: string
  edition: string        // ex: "MILA #8", "MILA #9"
  categorie: "conference" | "exposition" | "distinction" | "ambiance" | "touristique"
  photographe?: string
  ordre: number
  publie: boolean
  created_at: Timestamp
}

// ─── Rôle / Intervenant ────────────────────────────────────────────────────────
export type StatutRole =
  | "confirme"
  | "en_attente"
  | "decline"
  | "present"

export type TypeRole =
  | "auteur_invite"
  | "animateur"
  | "membre_jury"
  | "staff"
  | "intervenant_institutionnel"
  | "benevole"

export interface Role {
  id: string
  personne_nom: string
  personne_email?: string
  photo_url?: string
  type: TypeRole
  statut: StatutRole
  accreditation: boolean
  activites_ids: string[]  // activités dans lesquelles cette personne intervient
  notes?: string
  created_at: Timestamp
}

// ─── Auteur à l'honneur ────────────────────────────────────────────────────────
// Document unique dans Firestore (id fixe : "current")
export interface AuteurHonneur {
  id: "current"
  nom: string
  prenom: string
  photo_url: string       // URL Firebase Storage
  biographie_courte: string
  biographie_longue: string
  citation: string
  pays: string
  bibliographie: {
    titre: string
    annee: number
    editeur: string
  }[]
  updated_at: Timestamp
}

// ─── Admin utilisateur ─────────────────────────────────────────────────────────
export interface AdminUser {
  uid: string
  email: string
  nom: string
  role_admin: "super_admin" | "editeur" | "lecteur"
  created_at: Timestamp
}

// ─── Types utilitaires ─────────────────────────────────────────────────────────

// Données de formulaire (sans id ni timestamps — générés par Firestore)
export type CreateInscrit = Omit<Inscrit, "id" | "created_at" | "statut">
export type CreateAuteur  = Omit<Auteur,  "id" | "created_at" | "updated_at">
export type CreateLivre   = Omit<Livre,   "id" | "created_at">
export type UpdateAuteurHonneur = Omit<AuteurHonneur, "id" | "updated_at">
```

---

## 6. Couche 3 — Services Firestore

Les services sont des fonctions async pures qui encapsulent tous les appels Firestore.
Les pages et composants n'appellent **jamais** Firestore directement — ils passent toujours
par un service. Cela facilite les tests et le remplacement futur des sources de données.

### 6.1 `inscrits.ts`

Ce service est le plus critique : il alimente le formulaire public d'inscription
(`/front/inscription`) ET le backoffice admin (`/admin/inscrits`).

```ts
// lib/services/inscrits.ts

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where,
  serverTimestamp, Timestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Inscrit, CreateInscrit } from "@/lib/types"

const COL = "inscrits"

// Lire tous les inscrits (admin/inscrits)
export async function getAllInscrits(): Promise<Inscrit[]> {
  const q = query(collection(db, COL), orderBy("created_at", "desc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Inscrit))
}

// Lire un inscrit par id (détail dans le RightDrawer admin)
export async function getInscritById(id: string): Promise<Inscrit | null> {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } as Inscrit : null
}

// Filtrer par statut (admin : onglets "en attente", "confirmés")
export async function getInscritsByStatut(
  statut: Inscrit["statut"]
): Promise<Inscrit[]> {
  const q = query(
    collection(db, COL),
    where("statut", "==", statut),
    orderBy("created_at", "desc")
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Inscrit))
}

// Créer un inscrit — appelé depuis le formulaire public /front/inscription
export async function createInscrit(data: CreateInscrit): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    statut: "en_attente",
    created_at: serverTimestamp(),
  })
  return ref.id
}

// Mettre à jour le statut (admin : confirmer / annuler)
export async function updateInscritStatut(
  id: string,
  statut: Inscrit["statut"]
): Promise<void> {
  await updateDoc(doc(db, COL, id), { statut })
}

// Mettre à jour toutes les infos (admin : formulaire d'édition RightDrawer)
export async function updateInscrit(
  id: string,
  data: Partial<Omit<Inscrit, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

// Supprimer un inscrit (admin : après ConfirmModal)
export async function deleteInscrit(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}

// Compter les inscrits (dashboard : KPI)
export async function countInscrits(): Promise<number> {
  const snap = await getDocs(collection(db, COL))
  return snap.size
}

// Inscrits du jour (dashboard : KPI "inscriptions aujourd'hui")
export async function getInscritsAujourdhui(): Promise<Inscrit[]> {
  const debut = new Date()
  debut.setHours(0, 0, 0, 0)
  const q = query(
    collection(db, COL),
    where("created_at", ">=", Timestamp.fromDate(debut)),
    orderBy("created_at", "desc")
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Inscrit))
}
```

### 6.2 `auteurs.ts`

Alimente les pages `/front/auteurs`, `/front/auteurs/[slug]`, et le backoffice.

```ts
// lib/services/auteurs.ts

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Auteur, CreateAuteur } from "@/lib/types"

const COL = "auteurs"

export async function getAllAuteurs(): Promise<Auteur[]> {
  const q = query(collection(db, COL), orderBy("nom", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Auteur))
}

// Utilisé par /front/auteurs/[slug] et generateStaticParams
export async function getAuteurBySlug(slug: string): Promise<Auteur | null> {
  const q = query(collection(db, COL), where("slug", "==", slug))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() } as Auteur
}

// Auteurs d'un pays donné (page /front/pays-invites)
export async function getAuteursByPays(pays_id: string): Promise<Auteur[]> {
  const q = query(collection(db, COL), where("pays_id", "==", pays_id))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Auteur))
}

export async function createAuteur(data: CreateAuteur): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateAuteur(
  id: string,
  data: Partial<Omit<Auteur, "id">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), {
    ...data,
    updated_at: serverTimestamp(),
  })
}

export async function deleteAuteur(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}

// Pour generateStaticParams dans /front/auteurs/[slug]/page.tsx
export async function getAllSlugs(): Promise<string[]> {
  const snap = await getDocs(collection(db, COL))
  return snap.docs.map(d => d.data().slug as string)
}
```

### 6.3 `livres.ts`

Alimente la `BooksShowcase` homepage, la page `/front/librairie` et l'admin `/admin/livres`.

```ts
// lib/services/livres.ts

import {
  collection, doc, addDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Livre, CreateLivre } from "@/lib/types"

const COL = "livres"

export async function getAllLivres(): Promise<Livre[]> {
  const q = query(collection(db, COL), orderBy("created_at", "desc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

// Livres mis en avant — homepage BooksShowcase (max 4)
export async function getLivresFeatured(): Promise<Livre[]> {
  const q = query(collection(db, COL), where("featured", "==", true))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

// Livres d'un auteur — page /front/auteurs/[slug]
export async function getLivresByAuteur(auteur_id: string): Promise<Livre[]> {
  const q = query(collection(db, COL), where("auteur_id", "==", auteur_id))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Livre))
}

export async function createLivre(data: CreateLivre): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateLivre(
  id: string,
  data: Partial<Omit<Livre, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function toggleFeatured(id: string, featured: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { featured })
}

export async function deleteLivre(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
```

### 6.4 `partenaires.ts`

Alimente `PartnersCarousel` (homepage), `/front/partenaires` et `/admin/partenaires`.

```ts
// lib/services/partenaires.ts

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Partenaire } from "@/lib/types"

const COL = "partenaires"

// Tous les partenaires actifs — pages front
export async function getPartenairesActifs(): Promise<Partenaire[]> {
  const q = query(
    collection(db, COL),
    where("actif", "==", true),
    orderBy("ordre", "asc")
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Partenaire))
}

// Tous les partenaires (actifs + inactifs) — page admin
export async function getAllPartenaires(): Promise<Partenaire[]> {
  const q = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Partenaire))
}

export async function createPartenaire(
  data: Omit<Partenaire, "id" | "created_at">
): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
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
```

### 6.5 `programme.ts`

Alimente `/front/programme` et `/admin/programme`.

```ts
// lib/services/programme.ts

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Activite } from "@/lib/types"

const COL = "programme"

// Activités publiées — page front /front/programme
export async function getActivitesPubliees(): Promise<Activite[]> {
  const q = query(
    collection(db, COL),
    where("publie", "==", true),
    orderBy("date_debut", "asc")
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Activite))
}

// Toutes les activités — admin /admin/programme
export async function getAllActivites(): Promise<Activite[]> {
  const q = query(collection(db, COL), orderBy("date_debut", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Activite))
}

// Activités d'un type — filtrage admin
export async function getActivitesByType(type: Activite["type"]): Promise<Activite[]> {
  const q = query(collection(db, COL), where("type", "==", type))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Activite))
}

export async function createActivite(
  data: Omit<Activite, "id" | "created_at" | "updated_at">
): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateActivite(
  id: string,
  data: Partial<Omit<Activite, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), {
    ...data,
    updated_at: serverTimestamp(),
  })
}

export async function togglePublication(id: string, publie: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { publie, updated_at: serverTimestamp() })
}

export async function deleteActivite(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
```

### 6.6 `galerie.ts`

Alimente `/front/galerie` et `/admin/galerie`. Les URLs viennent de Firebase Storage.

```ts
// lib/services/galerie.ts

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { PhotoGalerie } from "@/lib/types"

const COL = "galerie"

// Photos publiées — page front /front/galerie
export async function getPhotosPubliees(): Promise<PhotoGalerie[]> {
  const q = query(
    collection(db, COL),
    where("publie", "==", true),
    orderBy("ordre", "asc")
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PhotoGalerie))
}

// Toutes les photos — admin /admin/galerie
export async function getAllPhotos(): Promise<PhotoGalerie[]> {
  const q = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PhotoGalerie))
}

// Ajouter une photo (après upload Storage — l'url est déjà résolue)
export async function createPhoto(
  data: Omit<PhotoGalerie, "id" | "created_at">
): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updatePhoto(
  id: string,
  data: Partial<Omit<PhotoGalerie, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function togglePhotoPublication(id: string, publie: boolean): Promise<void> {
  await updateDoc(doc(db, COL, id), { publie })
}

export async function deletePhoto(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
```

### 6.7 `paysInvites.ts`

Alimente `/front/pays-invites` et `/admin/pays-invites`.

```ts
// lib/services/paysInvites.ts

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { PaysInvite } from "@/lib/types"

const COL = "pays_invites"

export async function getAllPays(): Promise<PaysInvite[]> {
  const q = query(collection(db, COL), orderBy("ordre", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PaysInvite))
}

// Pays à l'honneur (section spéciale dans la page front)
export async function getPaysHonneur(): Promise<PaysInvite | null> {
  const q = query(collection(db, COL), where("est_pays_honneur", "==", true))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() } as PaysInvite
}

export async function createPays(
  data: Omit<PaysInvite, "id" | "created_at">
): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updatePays(
  id: string,
  data: Partial<Omit<PaysInvite, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function setPayshonneur(id: string): Promise<void> {
  // D'abord retirer le statut de tous les pays
  const tous = await getAllPays()
  const batch_promises = tous.map(p =>
    updateDoc(doc(db, COL, p.id), { est_pays_honneur: false })
  )
  await Promise.all(batch_promises)
  // Puis définir le nouveau pays à l'honneur
  await updateDoc(doc(db, COL, id), { est_pays_honneur: true })
}

export async function deletePays(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
```

### 6.8 `roles.ts`

Alimente `/admin/roles` et les activités du programme (intervenants).

```ts
// lib/services/roles.ts

import {
  collection, doc, addDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, where, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { Role } from "@/lib/types"

const COL = "roles"

export async function getAllRoles(): Promise<Role[]> {
  const q = query(collection(db, COL), orderBy("personne_nom", "asc"))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Role))
}

export async function getRolesByType(type: Role["type"]): Promise<Role[]> {
  const q = query(collection(db, COL), where("type", "==", type))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Role))
}

export async function createRole(
  data: Omit<Role, "id" | "created_at">
): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateRole(
  id: string,
  data: Partial<Omit<Role, "id" | "created_at">>
): Promise<void> {
  await updateDoc(doc(db, COL, id), data)
}

export async function updateStatutRole(
  id: string,
  statut: Role["statut"]
): Promise<void> {
  await updateDoc(doc(db, COL, id), { statut })
}

export async function deleteRole(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
```

### 6.9 `auteurHonneur.ts`

Document unique dans Firestore avec l'id fixe `"current"`.
Alimente `AuteurHonneurSection` (homepage) et `/admin/auteur-honneur`.

```ts
// lib/services/auteurHonneur.ts

import {
  doc, getDoc, setDoc, updateDoc, serverTimestamp
} from "firebase/firestore"
import db from "@/lib/firebase/db"
import type { AuteurHonneur, UpdateAuteurHonneur } from "@/lib/types"

const DOC_ID = "current"
const COL    = "auteur_honneur"

export async function getAuteurHonneur(): Promise<AuteurHonneur | null> {
  const snap = await getDoc(doc(db, COL, DOC_ID))
  return snap.exists() ? { id: "current", ...snap.data() } as AuteurHonneur : null
}

// setDoc avec merge: true — crée le document s'il n'existe pas encore
export async function setAuteurHonneur(data: UpdateAuteurHonneur): Promise<void> {
  await setDoc(
    doc(db, COL, DOC_ID),
    { ...data, updated_at: serverTimestamp() },
    { merge: true }
  )
}

export async function updateAuteurHonneur(
  data: Partial<UpdateAuteurHonneur>
): Promise<void> {
  await updateDoc(doc(db, COL, DOC_ID), {
    ...data,
    updated_at: serverTimestamp(),
  })
}
```

---

## 7. Couche 4 — Hooks React

Les hooks sont utilisés exclusivement dans les **Client Components** (marqués `"use client"`).
Pour les Server Components (pages Next.js sans `"use client"`), on appelle directement les
services — pas de hooks.

### 7.1 `useAuth.ts`

Suit l'état de connexion de l'utilisateur admin en temps réel.

```ts
// lib/hooks/useAuth.ts
"use client"

import { useEffect, useState } from "react"
import { onAuthStateChanged, User } from "firebase/auth"
import auth from "@/lib/firebase/auth"

interface UseAuthReturn {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
}

export function useAuth(): UseAuthReturn {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  return {
    user,
    loading,
    isAuthenticated: !!user,
  }
}
```

### 7.2 `useFirestore.ts`

Hook générique pour lire une liste de documents depuis n'importe quelle collection.
Gère les états de chargement et d'erreur.

```ts
// lib/hooks/useFirestore.ts
"use client"

import { useEffect, useState } from "react"
import { getDocs, Query, DocumentData } from "firebase/firestore"

interface UseFirestoreReturn<T> {
  data: T[]
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useFirestore<T extends { id: string }>(
  queryFn: () => Promise<T[]>
): UseFirestoreReturn<T> {
  const [data, setData]       = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)
  const [tick, setTick]       = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    queryFn()
      .then(results => { if (!cancelled) { setData(results); setLoading(false) } })
      .catch(err    => { if (!cancelled) { setError(err.message); setLoading(false) } })

    return () => { cancelled = true }
  }, [tick])

  return {
    data,
    loading,
    error,
    refetch: () => setTick(t => t + 1),
  }
}
```

### 7.3 `useRealtime.ts`

Hook pour les mises à jour en temps réel via `onSnapshot`. Utilisé dans le dashboard
admin pour voir les nouvelles inscriptions sans recharger la page.

```ts
// lib/hooks/useRealtime.ts
"use client"

import { useEffect, useState } from "react"
import {
  collection, query, orderBy, limit,
  onSnapshot, QueryConstraint
} from "firebase/firestore"
import db from "@/lib/firebase/db"

interface UseRealtimeReturn<T> {
  data: T[]
  loading: boolean
  error: string | null
}

export function useRealtime<T extends { id: string }>(
  collectionName: string,
  constraints: QueryConstraint[] = [],
  maxResults: number = 10
): UseRealtimeReturn<T> {
  const [data, setData]       = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    const q = query(
      collection(db, collectionName),
      ...constraints,
      limit(maxResults)
    )

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const results = snap.docs.map(d => ({ id: d.id, ...d.data() } as T))
        setData(results)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [collectionName])

  return { data, loading, error }
}
```

**Utilisation dans le dashboard :**
```ts
// Dans app/admin/dashboard/page.tsx
import { useRealtime } from "@/lib/hooks/useRealtime"
import { orderBy } from "firebase/firestore"
import type { Inscrit } from "@/lib/types"

const { data: derniersInscrits, loading } = useRealtime<Inscrit>(
  "inscrits",
  [orderBy("created_at", "desc")],
  10
)
```

### 7.4 `useStorage.ts`

Hook pour uploader un fichier vers Firebase Storage et récupérer son URL publique.
Utilisé dans les formulaires admin avec upload d'image (galerie, partenaires, auteurs, livres).

```ts
// lib/hooks/useStorage.ts
"use client"

import { useState } from "react"
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage"
import storage from "@/lib/firebase/storage"

interface UseStorageReturn {
  upload: (file: File, path: string) => Promise<string>
  progress: number
  uploading: boolean
  error: string | null
}

export function useStorage(): UseStorageReturn {
  const [progress, setProgress]   = useState(0)
  const [uploading, setUploading] = useState(false)
  const [error, setError]         = useState<string | null>(null)

  const upload = (file: File, path: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      setUploading(true)
      setProgress(0)
      setError(null)

      const storageRef = ref(storage, path)
      const task = uploadBytesResumable(storageRef, file)

      task.on(
        "state_changed",
        (snap) => {
          const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100)
          setProgress(pct)
        },
        (err) => {
          setError(err.message)
          setUploading(false)
          reject(err)
        },
        async () => {
          const url = await getDownloadURL(task.snapshot.ref)
          setUploading(false)
          setProgress(100)
          resolve(url)
        }
      )
    })
  }

  return { upload, progress, uploading, error }
}
```

**Utilisation dans un formulaire admin :**
```ts
const { upload, progress, uploading } = useStorage()

const handlePhotoUpload = async (file: File) => {
  // path structuré : collection/id-unique/nom-fichier
  const path = `galerie/${Date.now()}-${file.name}`
  const url  = await upload(file, path)
  // url = "https://firebasestorage.googleapis.com/..." prête à stocker en Firestore
  await createPhoto({ url, legende: "", ordre: 0, publie: false, ... })
}
```

---

## 8. Couche 5 — Contexte Auth

Le contexte rend l'état d'authentification accessible à tous les composants enfants
sans prop drilling. Il wrap le layout racine de l'admin.

```tsx
// lib/context/AuthContext.tsx
"use client"

import {
  createContext, useContext, useEffect, useState, ReactNode
} from "react"
import {
  onAuthStateChanged, signInWithEmailAndPassword,
  signOut as firebaseSignOut, User
} from "firebase/auth"
import auth from "@/lib/firebase/auth"

interface AuthContextType {
  user:            User | null
  loading:         boolean
  signIn:          (email: string, password: string) => Promise<void>
  signOut:         () => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password)
    // Le onAuthStateChanged ci-dessus mettra à jour user automatiquement
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signIn,
      signOut,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook consommateur — utilisé dans navbar, pages admin, etc.
export function useAuthContext(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuthContext doit être utilisé dans AuthProvider")
  return ctx
}
```

**Intégration dans le layout admin :**
```tsx
// app/admin/layout.tsx
import { AuthProvider } from "@/lib/context/AuthContext"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  )
}
```

---

## 9. Couche 6 — Server Actions

### 9.1 `auth.ts` (Server Action)

```ts
// lib/actions/auth.ts
"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

// Cette Server Action est appelée depuis le formulaire /admin/login
// Elle utilise le SDK Admin pour vérifier le token Firebase côté serveur
// et créer un cookie de session sécurisé (httpOnly)

export async function loginAction(formData: FormData) {
  const email    = formData.get("email")    as string
  const password = formData.get("password") as string

  // Note : la vérification du mot de passe se fait côté client avec Firebase Auth
  // Le formulaire login/page.tsx fait signInWithEmailAndPassword,
  // récupère le idToken, puis appelle cette Server Action avec le token

  const idToken = formData.get("idToken") as string

  // Vérifier le token avec Firebase Admin SDK (optionnel en dev, recommandé en prod)
  // const decodedToken = await adminAuth.verifyIdToken(idToken)

  // Créer un cookie de session (durée : 7 jours)
  const cookieStore = await cookies()
  cookieStore.set("session", idToken, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge:   60 * 60 * 24 * 7, // 7 jours en secondes
    path:     "/",
  })

  redirect("/admin/dashboard")
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete("session")
  redirect("/admin/login")
}
```

### 9.2 `upload.ts` (Server Action)

```ts
// lib/actions/upload.ts
"use server"

// Cette Server Action reçoit un fichier, génère un chemin Storage sécurisé,
// et retourne l'URL publique. Utilise le SDK Admin pour bypasser les règles Storage.

// Pour l'instant, l'upload se fait côté client via useStorage.ts
// Cette Server Action sera utilisée si on veut valider les fichiers côté serveur
// (type MIME, taille, virus scan) avant l'upload.

export async function validateAndUpload(formData: FormData) {
  const file     = formData.get("file") as File
  const folder   = formData.get("folder") as string // "galerie", "auteurs", "partenaires"

  // Validation côté serveur
  const MAX_SIZE = 5 * 1024 * 1024 // 5 Mo
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]

  if (file.size > MAX_SIZE) {
    throw new Error("Fichier trop volumineux (max 5 Mo)")
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Format non autorisé (JPEG, PNG, WebP uniquement)")
  }

  // L'upload effectif est fait côté client avec useStorage
  // Retourner les métadonnées validées
  return {
    valid:    true,
    filename: `${folder}/${Date.now()}-${file.name.replace(/\s/g, "-")}`,
    size:     file.size,
    type:     file.type,
  }
}
```

---

## 10. Middleware — Protection des routes admin

Le middleware s'exécute sur le serveur avant chaque requête vers `/admin/*`.
Il vérifie la présence du cookie de session — si absent, redirige vers `/admin/login`.

```ts
// middleware.ts  ← à créer à la RACINE du projet (même niveau que app/)

import { NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // On protège toutes les routes /admin/* SAUF /admin/login
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const session = request.cookies.get("session")

    if (!session?.value) {
      // Pas de session → redirection vers login avec l'URL d'origine en paramètre
      const loginUrl = new URL("/admin/login", request.url)
      loginUrl.searchParams.set("from", pathname)
      return NextResponse.redirect(loginUrl)
    }

    // TODO en production : vérifier la validité du token Firebase Admin SDK
    // const decodedToken = await adminAuth.verifyIdToken(session.value)
    // if (!decodedToken) return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  // Le middleware ne s'exécute que sur ces chemins (optimisation performance)
  matcher: ["/admin/:path*"],
}
```

---

## 11. Intégration page par page — Front public

### `/` — Page d'accueil `app/(home)/page.tsx`

La homepage est un **Server Component**. Elle fetch les données directement avec les
services, sans hooks. Les données sont passées en props aux composants enfants.

```tsx
// app/(home)/page.tsx
import { getAuteurHonneur }     from "@/lib/services/auteurHonneur"
import { getLivresFeatured }    from "@/lib/services/livres"
import { getPartenairesActifs } from "@/lib/services/partenaires"
import { countInscrits }        from "@/lib/services/inscrits"
import { getActivitesPubliees } from "@/lib/services/programme"

// Composants (certains sont Client Components avec leurs propres états)
import Hero                  from "@/components/front/Hero"
import AuteurHonneurSection  from "@/components/front/AuteurHonneurSection"
import MotCommissaireSection from "@/components/front/MotCommissaireSection"
import ParticipantsCounter   from "@/components/front/ParticipantsCounter"
import BooksShowcase         from "@/components/front/BooksShowcase"
import Activities            from "@/components/front/Activities"
import PartnersCarousel      from "@/components/front/PartnersCarousel"
import NewsSection           from "@/components/front/NewsSection"

export default async function HomePage() {
  // Fetch parallèle — toutes les requêtes partent en même temps
  const [auteurHonneur, livres, partenaires, nbInscrits, activites] =
    await Promise.all([
      getAuteurHonneur(),
      getLivresFeatured(),
      getPartenairesActifs(),
      countInscrits(),
      getActivitesPubliees(),
    ])

  return (
    <main>
      <Hero />
      {/* Countdown : pas de données Firebase, juste la date cible */}
      <AuteurHonneurSection auteur={auteurHonneur} />
      <MotCommissaireSection />
      <ParticipantsCounter count={nbInscrits} />
      <Activities activites={activites} />
      <BooksShowcase livres={livres} />
      <NewsSection />
      <PartnersCarousel partenaires={partenaires} />
    </main>
  )
}
```

### `/front/auteurs` — Catalogue auteurs `app/front/auteurs/page.tsx`

```tsx
// app/front/auteurs/page.tsx
import { getAllAuteurs } from "@/lib/services/auteurs"
import type { Auteur }  from "@/lib/types"

export default async function AuteursPage() {
  const auteurs: Auteur[] = await getAllAuteurs()
  // Passer les données au composant client qui gère les filtres et la recherche
  return <AuteursGrid auteurs={auteurs} />
}
```

### `/front/auteurs/[slug]` — Profil auteur `app/front/auteurs/[slug]/page.tsx`

```tsx
// app/front/auteurs/[slug]/page.tsx
import { getAuteurBySlug } from "@/lib/services/auteurs"
import { getLivresByAuteur } from "@/lib/services/livres"
import { notFound } from "next/navigation"

// generateStaticParams : pré-génère toutes les pages auteurs au build
export async function generateStaticParams() {
  const { getAllSlugs } = await import("@/lib/services/auteurs")
  const slugs = await getAllSlugs()
  return slugs.map(slug => ({ slug }))
}

export default async function AuteurPage({ params }: { params: { slug: string } }) {
  const auteur = await getAuteurBySlug(params.slug)
  if (!auteur) notFound()

  const livres = await getLivresByAuteur(auteur.id)

  return (
    <article>
      {/* Afficher le profil complet de l'auteur */}
      <h1>{auteur.prenom} {auteur.nom}</h1>
      <p>{auteur.biographie}</p>
      {/* Liste des livres */}
    </article>
  )
}
```

### `/front/programme` — Programme `app/front/programme/page.tsx`

```tsx
// app/front/programme/page.tsx
import { getActivitesPubliees } from "@/lib/services/programme"

export default async function ProgrammePage() {
  const activites = await getActivitesPubliees()
  // Grouper par jour pour l'affichage en onglets Jour 1 / Jour 2 / Jour 3
  const parJour = activites.reduce((acc, activite) => {
    const date = activite.date_debut.toDate().toLocaleDateString("fr-FR", {
      weekday: "long", day: "numeric", month: "long"
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(activite)
    return acc
  }, {} as Record<string, typeof activites>)

  return <ProgrammeCalendrier parJour={parJour} />
}
```

### `/front/pays-invites` — Pays invités `app/front/pays-invites/page.tsx`

```tsx
// app/front/pays-invites/page.tsx
import { getAllPays, getPaysHonneur } from "@/lib/services/paysInvites"
import { getAuteursByPays }          from "@/lib/services/auteurs"

export default async function PaysInvitesPage() {
  const [tousPays, paysHonneur] = await Promise.all([
    getAllPays(),
    getPaysHonneur(),
  ])

  return (
    <section>
      {/* Section spéciale Pays à l'honneur : Le Gabon */}
      {paysHonneur && <PaysHonneurSection pays={paysHonneur} />}
      {/* Grille de tous les pays */}
      <PaysGrid pays={tousPays} />
    </section>
  )
}
```

### `/front/partenaires` — Partenaires `app/front/partenaires/page.tsx`

```tsx
// app/front/partenaires/page.tsx
import { getPartenairesActifs } from "@/lib/services/partenaires"

export default async function PartenairesPage() {
  const partenaires = await getPartenairesActifs()
  // Grouper par catégorie pour l'affichage en sections
  const parCategorie = {
    principal:       partenaires.filter(p => p.categorie === "principal"),
    institutionnel:  partenaires.filter(p => p.categorie === "institutionnel"),
    media:           partenaires.filter(p => p.categorie === "media"),
    soutien:         partenaires.filter(p => p.categorie === "soutien"),
  }
  return <PartenairesGrid parCategorie={parCategorie} />
}
```

### `/front/galerie` — Galerie `app/front/galerie/page.tsx`

```tsx
// app/front/galerie/page.tsx
import { getPhotosPubliees } from "@/lib/services/galerie"

export default async function GaleriePage() {
  const photos = await getPhotosPubliees()
  // Grouper par édition pour les filtres
  const parEdition = photos.reduce((acc, p) => {
    if (!acc[p.edition]) acc[p.edition] = []
    acc[p.edition].push(p)
    return acc
  }, {} as Record<string, typeof photos>)

  return <GalerieGrid photos={photos} parEdition={parEdition} />
}
```

### `/front/inscription` — Formulaire d'inscription `app/front/inscription/page.tsx`

La page inscription est un **Client Component** car elle gère un formulaire interactif
avec état local. Elle appelle directement `createInscrit` depuis le service.

```tsx
// app/front/inscription/page.tsx
"use client"

import { useState } from "react"
import { createInscrit } from "@/lib/services/inscrits"
import type { CreateInscrit } from "@/lib/types"

export default function InscriptionPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const data: CreateInscrit = {
      nom:                  formData.get("nom") as string,
      prenom:               formData.get("prenom") as string,
      email:                formData.get("email") as string,
      telephone:            formData.get("telephone") as string,
      pays:                 formData.get("pays") as string,
      type_participation:   formData.get("type") as CreateInscrit["type_participation"],
      sessions_souhaitees:  formData.getAll("sessions") as string[],
      besoins_speciaux:     formData.get("besoins") as string || undefined,
    }

    try {
      await createInscrit(data)
      setSuccess(true)
    } catch (err: any) {
      setError("Une erreur est survenue. Veuillez réessayer.")
    } finally {
      setLoading(false)
    }
  }

  if (success) return <SuccessMessage />

  return (
    <form onSubmit={handleSubmit}>
      {/* Champs du formulaire */}
      <button type="submit" disabled={loading}>
        {loading ? "Inscription en cours..." : "S'inscrire"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  )
}
```

### `/front/prix` — Prix littéraires `app/front/prix/page.tsx`

```tsx
// app/front/prix/page.tsx
// Les prix sont liés aux rôles (jury) et aux auteurs
import { getRolesByType } from "@/lib/services/roles"
import { getAuteurHonneur } from "@/lib/services/auteurHonneur"

export default async function PrixPage() {
  const [jury, auteurHonneur] = await Promise.all([
    getRolesByType("membre_jury"),
    getAuteurHonneur(),
  ])
  return <PrixSection jury={jury} auteurHonneur={auteurHonneur} />
}
```

### `/front/ecrivain` — Espace Écrivain `app/front/ecrivain/page.tsx`

```tsx
// app/front/ecrivain/page.tsx
import { getActivitesPubliees } from "@/lib/services/programme"
import { getRolesByType }       from "@/lib/services/roles"

export default async function EcrivainPage() {
  // Filtrer les activités de type "rencontre_professionnelle" pour les auteurs
  const toutesActivites = await getActivitesPubliees()
  const rencontresPro = toutesActivites.filter(
    a => a.type === "rencontre_professionnelle"
  )
  const auteurs = await getRolesByType("auteur_invite")

  return <EcrivainSection rencontresPro={rencontresPro} auteurs={auteurs} />
}
```

---

## 12. Intégration page par page — Admin backoffice

### `/admin/login` — Connexion `app/admin/login/page.tsx`

```tsx
// app/admin/login/page.tsx
"use client"

import { useState }              from "react"
import { useRouter }             from "next/navigation"
import { useAuthContext }        from "@/lib/context/AuthContext"

export default function LoginPage() {
  const { signIn }        = useAuthContext()
  const router            = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email    = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      await signIn(email, password)
      router.push("/admin/dashboard")
    } catch {
      setError("Email ou mot de passe incorrect")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email"    type="email"    required />
      <input name="password" type="password" required />
      <button type="submit" disabled={loading}>
        {loading ? "Connexion..." : "Se connecter"}
      </button>
      {error && <p>{error}</p>}
    </form>
  )
}
```

### `/admin/dashboard` — Tableau de bord `app/admin/dashboard/page.tsx`

Le dashboard mixte les données statiques (Server Component) et le temps réel
(Client Component via `useRealtime`).

```tsx
// app/admin/dashboard/page.tsx
// Server Component pour les KPIs initiaux (rapide, SEO-friendly)
import { countInscrits }        from "@/lib/services/inscrits"
import { getAllLivres }          from "@/lib/services/livres"
import { getAllPartenaires }     from "@/lib/services/partenaires"
import { getAllPays }            from "@/lib/services/paysInvites"
import DashboardClient          from "./DashboardClient" // 'use client' séparé

export default async function DashboardPage() {
  const [nbInscrits, nbLivres, nbPartenaires, nbPays] = await Promise.all([
    countInscrits(),
    getAllLivres().then(l => l.length),
    getAllPartenaires().then(p => p.length),
    getAllPays().then(p => p.length),
  ])

  return (
    <DashboardClient
      kpis={{ nbInscrits, nbLivres, nbPartenaires, nbPays }}
    />
  )
}

// app/admin/dashboard/DashboardClient.tsx
"use client"
import { useRealtime }  from "@/lib/hooks/useRealtime"
import { orderBy }      from "firebase/firestore"
import type { Inscrit } from "@/lib/types"

export default function DashboardClient({ kpis }) {
  // Les 10 derniers inscrits se mettent à jour en temps réel
  const { data: derniersInscrits, loading } = useRealtime<Inscrit>(
    "inscrits",
    [orderBy("created_at", "desc")],
    10
  )

  return (
    <div>
      {/* Cartes KPI avec les données statiques */}
      <StatsCard label="Inscrits"    value={kpis.nbInscrits}    />
      <StatsCard label="Livres"      value={kpis.nbLivres}      />
      <StatsCard label="Partenaires" value={kpis.nbPartenaires} />
      <StatsCard label="Pays"        value={kpis.nbPays}        />
      {/* Liste temps réel des derniers inscrits */}
      {loading ? <Spinner /> : <DerniersInscrits data={derniersInscrits} />}
    </div>
  )
}
```

### `/admin/inscrits` — Gestion inscrits `app/admin/inscrits/page.tsx`

```tsx
// app/admin/inscrits/page.tsx
"use client"

import { useState, useEffect } from "react"
import {
  getAllInscrits, updateInscritStatut, deleteInscrit
} from "@/lib/services/inscrits"
import type { Inscrit } from "@/lib/types"
import DataTable    from "@/components/admin/data/DataTable"
import ConfirmModal from "@/components/admin/data/ConfirmModal"
import RightDrawer  from "@/components/admin/data/RightDrawer"

export default function InscritsPage() {
  const [inscrits, setInscrits]     = useState<Inscrit[]>([])
  const [loading, setLoading]       = useState(true)
  const [selected, setSelected]     = useState<Inscrit | null>(null)
  const [toDelete, setToDelete]     = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const fetchInscrits = async () => {
    setLoading(true)
    const data = await getAllInscrits()
    setInscrits(data)
    setLoading(false)
  }

  useEffect(() => { fetchInscrits() }, [])

  const handleDelete = async () => {
    if (!toDelete) return
    await deleteInscrit(toDelete)
    setToDelete(null)
    fetchInscrits() // rafraîchir la liste
  }

  const handleConfirmer = async (id: string) => {
    await updateInscritStatut(id, "confirme")
    fetchInscrits()
  }

  return (
    <>
      <DataTable
        data={inscrits}
        loading={loading}
        onEdit={(inscrit) => { setSelected(inscrit); setDrawerOpen(true) }}
        onDelete={(id)    => setToDelete(id)}
        onConfirmer={handleConfirmer}
      />

      {/* Panel d'édition latéral */}
      <RightDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Modifier l'inscrit"
      >
        {selected && (
          <InscritForm
            inscrit={selected}
            onSaved={() => { setDrawerOpen(false); fetchInscrits() }}
          />
        )}
      </RightDrawer>

      {/* Modal de confirmation suppression */}
      <ConfirmModal
        open={!!toDelete}
        message="Supprimer cet inscrit définitivement ?"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}
```

### `/admin/galerie` — Gestion galerie `app/admin/galerie/page.tsx`

```tsx
// app/admin/galerie/page.tsx
"use client"

import { useState, useEffect }            from "react"
import { getAllPhotos, createPhoto,
         togglePhotoPublication,
         deletePhoto }                     from "@/lib/services/galerie"
import { useStorage }                      from "@/lib/hooks/useStorage"
import type { PhotoGalerie }               from "@/lib/types"

export default function GalerieAdminPage() {
  const [photos, setPhotos]     = useState<PhotoGalerie[]>([])
  const { upload, progress, uploading } = useStorage()

  const handleUpload = async (files: FileList) => {
    for (const file of Array.from(files)) {
      const path = `galerie/${Date.now()}-${file.name}`
      const url  = await upload(file, path)
      await createPhoto({
        url,
        legende:     "",
        edition:     "MILA #9",
        categorie:   "ambiance",
        ordre:       photos.length + 1,
        publie:      false,
      })
    }
    fetchPhotos()
  }

  // ... reste de la page
}
```

### `/admin/auteur-honneur` — Auteure à l'honneur `app/admin/auteur-honneur/page.tsx`

```tsx
// app/admin/auteur-honneur/page.tsx
"use client"

import { useEffect, useState }             from "react"
import { getAuteurHonneur,
         updateAuteurHonneur }             from "@/lib/services/auteurHonneur"
import { useStorage }                      from "@/lib/hooks/useStorage"
import type { AuteurHonneur }              from "@/lib/types"

export default function AuteurHonneurPage() {
  const [data, setData]   = useState<AuteurHonneur | null>(null)
  const { upload }        = useStorage()

  useEffect(() => {
    getAuteurHonneur().then(setData)
  }, [])

  const handleSave = async (formData: Partial<AuteurHonneur>) => {
    await updateAuteurHonneur(formData)
    setData(prev => prev ? { ...prev, ...formData } : null)
  }

  const handlePhotoUpload = async (file: File) => {
    const url = await upload(file, `auteur-honneur/${Date.now()}-${file.name}`)
    await updateAuteurHonneur({ photo_url: url })
  }

  return data ? (
    <AuteurHonneurForm data={data} onSave={handleSave} onPhotoUpload={handlePhotoUpload} />
  ) : (
    <Spinner />
  )
}
```

### `/admin/programme` — Programme `app/admin/programme/page.tsx`

```tsx
// app/admin/programme/page.tsx
"use client"

import { useState, useEffect }             from "react"
import {
  getAllActivites, createActivite,
  updateActivite, togglePublication,
  deleteActivite
}                                           from "@/lib/services/programme"
import { getAllRoles }                      from "@/lib/services/roles"
import type { Activite, Role }             from "@/lib/types"

export default function ProgrammeAdminPage() {
  const [activites, setActivites]   = useState<Activite[]>([])
  const [roles, setRoles]           = useState<Role[]>([])

  useEffect(() => {
    Promise.all([getAllActivites(), getAllRoles()])
      .then(([a, r]) => { setActivites(a); setRoles(r) })
  }, [])

  // Les roles alimentent la liste déroulante "Intervenants" dans le formulaire
  // d'ajout/modification d'activité
}
```

---

## 13. Intégration dans les composants front

### `ParticipantsCounter.tsx`

Reçoit le `count` en props depuis la homepage (Server Component).
Le compteur s'anime à l'affichage — pas besoin de Firestore dans le composant lui-même.

```tsx
// components/front/ParticipantsCounter.tsx
"use client"

import { useEffect, useState } from "react"

interface Props { count: number }

export default function ParticipantsCounter({ count }: Props) {
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    // Animation de 0 à count en 1.5 secondes
    let start = 0
    const increment = count / 60 // 60 frames à ~25ms
    const timer = setInterval(() => {
      start += increment
      if (start >= count) { setDisplayed(count); clearInterval(timer) }
      else setDisplayed(Math.floor(start))
    }, 25)
    return () => clearInterval(timer)
  }, [count])

  return <span className="text-6xl font-bold">{displayed.toLocaleString()}</span>
}
```

### `AuteurHonneurSection.tsx`

Reçoit les données de l'auteure depuis la homepage.

```tsx
// components/front/AuteurHonneurSection.tsx
import type { AuteurHonneur } from "@/lib/types"
import Image from "next/image"

interface Props { auteur: AuteurHonneur | null }

export default function AuteurHonneurSection({ auteur }: Props) {
  if (!auteur) return null
  return (
    <section>
      <Image src={auteur.photo_url} alt={`${auteur.prenom} ${auteur.nom}`}
             width={400} height={500} />
      <h2>{auteur.prenom} {auteur.nom}</h2>
      <blockquote>{auteur.citation}</blockquote>
      <p>{auteur.biographie_courte}</p>
    </section>
  )
}
```

### `PartnersCarousel.tsx`

Reçoit les partenaires depuis la homepage. Carousel géré en pur CSS/JS.

```tsx
// components/front/PartnersCarousel.tsx
import type { Partenaire } from "@/lib/types"
import Image from "next/image"

interface Props { partenaires: Partenaire[] }

export default function PartnersCarousel({ partenaires }: Props) {
  return (
    <div className="overflow-hidden">
      <div className="flex animate-scroll gap-8">
        {[...partenaires, ...partenaires].map((p, i) => (
          <a key={i} href={p.site_url} target="_blank" rel="noopener">
            <Image src={p.logo_url} alt={p.nom} width={120} height={60}
                   className="object-contain" />
          </a>
        ))}
      </div>
    </div>
  )
}
```

### `NotificationsPanel.tsx`

Utilise `useRealtime` pour afficher les nouvelles inscriptions en direct.

```tsx
// components/admin/NotificationsPanel.tsx
"use client"

import { useRealtime } from "@/lib/hooks/useRealtime"
import { orderBy }     from "firebase/firestore"
import type { Inscrit } from "@/lib/types"

export default function NotificationsPanel({ open }: { open: boolean }) {
  const { data: nouvelles } = useRealtime<Inscrit>(
    "inscrits",
    [orderBy("created_at", "desc")],
    5
  )

  return (
    <div className={`panel ${open ? "open" : ""}`}>
      <h3>Dernières inscriptions</h3>
      {nouvelles.map(i => (
        <div key={i.id}>
          <span>{i.prenom} {i.nom}</span>
          <span>{i.pays}</span>
        </div>
      ))}
    </div>
  )
}
```

---

## 14. Règles de sécurité Firestore

À déployer depuis la console Firebase → Firestore → Onglet "Règles", ou via Firebase CLI.

```js
// firestore.rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // ── Fonctions utilitaires ──────────────────────────────────────────────────
    function isAuthenticated() {
      return request.auth != null;
    }

    function isAdmin() {
      // Vérifie que l'utilisateur connecté existe dans la collection admins
      return isAuthenticated() &&
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

    // ── Inscrits ───────────────────────────────────────────────────────────────
    // Lecture : admin seulement
    // Création : public (formulaire d'inscription)
    // Modification / Suppression : admin seulement
    match /inscrits/{id} {
      allow read:   if isAdmin();
      allow create: if true; // formulaire public
      allow update, delete: if isAdmin();
    }

    // ── Auteurs ────────────────────────────────────────────────────────────────
    // Lecture : public (pages /front/auteurs)
    // Écriture : admin seulement
    match /auteurs/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Livres ─────────────────────────────────────────────────────────────────
    match /livres/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Partenaires ────────────────────────────────────────────────────────────
    match /partenaires/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Pays invités ───────────────────────────────────────────────────────────
    match /pays_invites/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Programme ──────────────────────────────────────────────────────────────
    match /programme/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Galerie ────────────────────────────────────────────────────────────────
    match /galerie/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Rôles ──────────────────────────────────────────────────────────────────
    match /roles/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Auteur à l'honneur ─────────────────────────────────────────────────────
    match /auteur_honneur/{id} {
      allow read:  if true;
      allow write: if isAdmin();
    }

    // ── Admins ─────────────────────────────────────────────────────────────────
    // Seul un super admin peut créer/modifier d'autres admins
    // Pour commencer : gérer manuellement depuis la console Firebase
    match /admins/{uid} {
      allow read:  if isAuthenticated() && request.auth.uid == uid;
      allow write: if false; // gérer via la console Firebase uniquement
    }
  }
}
```

---

## 15. Règles de sécurité Storage

```js
// storage.rules

rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    // ── Fonctions utilitaires ──────────────────────────────────────────────────
    function isAuthenticated() {
      return request.auth != null;
    }

    function isValidImage() {
      return request.resource.contentType.matches('image/.*')
        && request.resource.size < 5 * 1024 * 1024; // max 5 Mo
    }

    // ── Galerie ────────────────────────────────────────────────────────────────
    // Lecture publique, écriture admin authentifié
    match /galerie/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }

    // ── Auteurs (photos profil) ────────────────────────────────────────────────
    match /auteurs/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }

    // ── Auteur à l'honneur ─────────────────────────────────────────────────────
    match /auteur-honneur/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }

    // ── Partenaires (logos) ────────────────────────────────────────────────────
    match /partenaires/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }

    // ── Livres (couvertures) ───────────────────────────────────────────────────
    match /livres/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }

    // ── Pays invités (drapeaux) ────────────────────────────────────────────────
    match /pays/{filename} {
      allow read:  if true;
      allow write: if isAuthenticated() && isValidImage();
    }
  }
}
```

---

## 16. Ordre de migration depuis `mockData.ts`

Pour passer du mode statique (mockData) au mode Firebase, voici l'ordre recommandé
qui minimise les risques et permet de tester progressivement.

**Phase 1 — Données en lecture seule (sans impact admin)**
1. `auteur_honneur` — document unique, le plus simple
2. `partenaires` — alimente le carousel homepage
3. `pays_invites` — alimente /front/pays-invites
4. `auteurs` — alimente /front/auteurs

**Phase 2 — Données avec CRUD admin**
5. `livres` — CRUD simple, sans relations complexes
6. `galerie` — CRUD avec upload Storage
7. `programme` — CRUD avec relations (intervenants)
8. `roles` — référentiel des intervenants

**Phase 3 — Données critiques**
9. `inscrits` — formulaire public + admin + notifications temps réel

**Pour chaque migration :**
1. Créer la collection dans Firestore (importer les données de mockData.ts manuellement
   ou via un script d'import)
2. Créer le service (déjà fait ci-dessus)
3. Remplacer l'import de mockData dans la page concernée par l'appel au service
4. Tester en local
5. Vérifier les règles de sécurité Firestore pour cette collection

**Script d'import mockData → Firestore (optionnel)**
```ts
// scripts/seed.ts — à lancer une seule fois avec: npx ts-node scripts/seed.ts
import { initializeApp }     from "firebase/app"
import { getFirestore, collection, addDoc } from "firebase/firestore"
import { mockData }          from "../lib/data/mockData"

const app = initializeApp({ /* config */ })
const db  = getFirestore(app)

async function seed() {
  for (const auteur of mockData.auteurs) {
    await addDoc(collection(db, "auteurs"), auteur)
    console.log(`✓ Auteur importé : ${auteur.nom}`)
  }
  // Répéter pour chaque collection
}

seed().then(() => console.log("Seed terminé")).catch(console.error)
```

---

## 17. Déploiement Vercel

1. Pousser le projet sur GitHub (vérifier que `.env.local` est bien dans `.gitignore`)
2. Connecter le repo à [vercel.com](https://vercel.com)
3. Dans Vercel → Settings → Environment Variables → ajouter toutes les variables de `.env.local`
4. Vérifier que les variables sont bien affectées à l'environnement **Production**

```
NEXT_PUBLIC_FIREBASE_API_KEY            → Production
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN        → Production
NEXT_PUBLIC_FIREBASE_PROJECT_ID         → Production
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET     → Production
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID → Production
NEXT_PUBLIC_FIREBASE_APP_ID             → Production
FIREBASE_ADMIN_PROJECT_ID               → Production (si utilisé)
FIREBASE_ADMIN_CLIENT_EMAIL             → Production (si utilisé)
FIREBASE_ADMIN_PRIVATE_KEY              → Production (si utilisé)
```

5. Dans Firebase Console → Authentication → Domaines autorisés → ajouter le domaine Vercel
   (ex: `mila-festival.vercel.app`)
6. Dans Firebase Console → Storage → Règles → vérifier que les règles de prod sont déployées

---

*README Firebase généré le 16 juin 2026 — MILA #9 · Abidjan, Côte d'Ivoire*