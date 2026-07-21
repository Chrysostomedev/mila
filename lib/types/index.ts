// lib/types/index.ts
// Couche 2 — Interfaces TypeScript centralisées de toutes les entités MILA
// Règle : on n'importe JAMAIS depuis autre chose que ce fichier pour les types métier

import { Timestamp } from "firebase/firestore"

// ─── Auteur à l'honneur ────────────────────────────────────────────────────────
// Document UNIQUE dans Firestore : collection "auteur_honneur" / id fixe "current"
export interface AuteurHonneur {
  id: "current"
  nom: string
  prenom: string
  photo_url: string         // URL Firebase Storage
  biographie_courte: string // affichée homepage (max ~300 chars)
  biographie_longue: string // page /front/auteur-honneur ou /front/prix
  citation: string          // blockquote mis en avant
  pays: string              // ex : "Gabon"
  bibliographie: {
    titre: string
    annee: number
    editeur: string
  }[]
  updated_at: Timestamp
}

export type UpdateAuteurHonneur = Omit<AuteurHonneur, "id" | "updated_at">

// ─── Pays invité ───────────────────────────────────────────────────────────────
export interface PaysInvite {
  id: string
  nom: string
  code_iso: string          // ex: "GA" → utilisé pour emoji drapeau 🇬🇦
  drapeau_url?: string      // URL Storage (optionnel si on utilise code_iso)
  region: string            // ex: "Afrique centrale"
  focus_culturel: string    // texte court de présentation (2-3 lignes)
  est_pays_honneur: boolean // un seul pays à true à la fois
  auteurs_ids: string[]     // références IDs dans la collection auteurs
  ordre: number             // position dans la grille /front/pays-invites
  created_at: Timestamp
}

export type CreatePaysInvite = Omit<PaysInvite, "id" | "created_at">

// ─── Auteur ────────────────────────────────────────────────────────────────────
export interface Auteur {
  id: string
  nom: string
  prenom: string
  slug: string              // ex: "anzata-ouattara" → URL /front/auteurs/[slug]
  pays_id: string           // référence à pays_invites
  biographie: string
  photo_url: string         // URL Firebase Storage
  genre_litteraire: string[]
  oeuvres: string[]         // titres de livres
  est_auteur_honneur: boolean
  created_at: Timestamp
  updated_at: Timestamp
}

export type CreateAuteur = Omit<Auteur, "id" | "created_at" | "updated_at">

// ─── Livre ─────────────────────────────────────────────────────────────────────
export interface Livre {
  id: string
  titre: string
  auteur_id: string         // référence auteurs
  auteur_nom: string        // dénormalisé pour éviter jointures
  editeur: string
  annee: number
  isbn?: string
  couverture_url: string    // URL Firebase Storage
  genre: string
  description: string
  featured: boolean         // mis en avant BooksShowcase homepage (max 4)
  created_at: Timestamp
}

export type CreateLivre = Omit<Livre, "id" | "created_at">

// ─── Partenaire ────────────────────────────────────────────────────────────────
export interface Partenaire {
  id: string
  nom: string
  logo_url: string          // URL Firebase Storage
  site_url: string
  categorie: "principal" | "media" | "institutionnel" | "soutien"
  ordre: number             // position carousel + page partenaires
  actif: boolean
  created_at: Timestamp
}

export type CreatePartenaire = Omit<Partenaire, "id" | "created_at">

// ─── Programme — Activité ──────────────────────────────────────────────────────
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
  intervenants_ids: string[]   // références collection roles
  intervenants_noms: string[]  // dénormalisé pour éviter jointures
  publie: boolean
  created_at: Timestamp
  updated_at: Timestamp
}

export type CreateActivite = Omit<Activite, "id" | "created_at" | "updated_at">

// ─── Galerie — Photo ───────────────────────────────────────────────────────────
export type CategoriePhoto =
  | "conference"
  | "exposition"
  | "distinction"
  | "ambiance"
  | "touristique"

export interface PhotoGalerie {
  id: string
  url: string               // URL Firebase Storage
  legende: string
  edition: string           // ex: "MILA #8", "MILA #9"
  categorie: CategoriePhoto
  photographe?: string
  ordre: number             // position dans la grille
  publie: boolean
  created_at: Timestamp
}

export type CreatePhotoGalerie = Omit<PhotoGalerie, "id" | "created_at">

// ─── Rôle / Intervenant ────────────────────────────────────────────────────────
export type StatutRole = "confirme" | "en_attente" | "decline" | "present"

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
  activites_ids: string[]   // activités dans lesquelles cette personne intervient
  notes?: string
  created_at: Timestamp
}

export type CreateRole = Omit<Role, "id" | "created_at">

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

export type CreateInscrit = Omit<Inscrit, "id" | "created_at" | "statut">

// ─── Admin utilisateur ─────────────────────────────────────────────────────────
export interface AdminUser {
  uid: string
  email: string
  nom: string
  role_admin: "super_admin" | "editeur" | "lecteur"
  created_at: Timestamp
}

// ─── Types utilitaires génériques ─────────────────────────────────────────────

// Groupe les activités par jour (utilisé dans /front/programme)
export type ActivitesParJour = Record<string, Activite[]>

// Groupe les photos par édition (utilisé dans /front/galerie)
export type PhotosParEdition = Record<string, PhotoGalerie[]>

// Groupe les partenaires par catégorie (utilisé dans /front/partenaires)
export type PartenairesParCategorie = {
  principal: Partenaire[]
  institutionnel: Partenaire[]
  media: Partenaire[]
  soutien: Partenaire[]
}