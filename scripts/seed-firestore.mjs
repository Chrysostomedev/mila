// scripts/seed-firestore.mjs
// Seed Firestore avec les données mockées MILA
// Usage : node scripts/seed-firestore.mjs
// Prérequis : .env.local rempli avec les vraies clés Firebase

import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, addDoc, Timestamp } from "firebase/firestore";
import { readFileSync } from "fs";
import { resolve } from "path";

// ── Charger .env.local ────────────────────────────────────────────────────────
function loadEnv() {
  try {
    const lines = readFileSync(resolve(process.cwd(), ".env"), "utf8").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const [key, ...rest] = trimmed.split("=");
      if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
    }
    console.log("✅ .env chargé\n");
  } catch { console.error("❌ .env introuvable"); process.exit(1); }
}
loadEnv();

const app = initializeApp({
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
});
const db = getFirestore(app);

// ── Helper ────────────────────────────────────────────────────────────────────
const now = Timestamp.now();
async function seed(colName, docs, idField = null) {
  console.log(`📦 Seeding "${colName}"...`);
  for (const d of docs) {
    try {
      if (idField) {
        await setDoc(doc(db, colName, d[idField]), d);
      } else {
        await addDoc(collection(db, colName), d);
      }
    } catch (e) { console.error(`  ❌ Erreur sur`, d, e.message); }
  }
  console.log(`  ${docs.length} document(s) insérés\n`);
}

// ── DATA ──────────────────────────────────────────────────────────────────────

// AUTEUR À L'HONNEUR (document unique id: "current")
const auteurHonneur = {
  nom: "Ouattara",
  prenom: "Anzata",
  photo_url: "/img/mila1.jpeg",
  biographie_courte: "Journaliste et écrivaine ivoirienne célèbre pour sa série de recueils de nouvelles « Les Coups de la vie ».",
  biographie_longue: "Anzata Ouattara est une journaliste et écrivaine ivoirienne célèbre pour sa série de recueils de nouvelles intitulée « Les coups de la vie », relatant avec réalisme les aléas du quotidien en Afrique de l'Ouest. Elle est l'invitée d'honneur de cette 9ème édition.",
  citation: "#On va faire ça zoo!!!",
  pays: "Côte d'Ivoire",
  bibliographie: [
    { titre: "Les Coups de la vie (Tome 1)", annee: 2010, editeur: "NEI-CEDA" },
    { titre: "Les Coups de la vie (Tome 5)", annee: 2015, editeur: "NEI-CEDA" },
    { titre: "Les Coups de la vie (Tome 10)", annee: 2025, editeur: "NEI-CEDA" },
  ],
  updated_at: now,
};

// PAYS INVITÉS
const paysInvites = [
  {
    nom: "Gabon", code_iso: "GA", region: "Afrique centrale",
    focus_culturel: "Pays à l'honneur du MILA #9, le Gabon rayonne par sa richesse littéraire et ses forêts équatoriales.",
    est_pays_honneur: true, auteurs_ids: [], ordre: 1, created_at: now,
  },
  {
    nom: "Côte d'Ivoire", code_iso: "CI", region: "Afrique de l'Ouest",
    focus_culturel: "Pays hôte du festival, vibrante scène littéraire avec des voix engagées et populaires.",
    est_pays_honneur: false, auteurs_ids: [], ordre: 2, created_at: now,
  },
  {
    nom: "Sénégal", code_iso: "SN", region: "Afrique de l'Ouest",
    focus_culturel: "Berceau de la négritude, le Sénégal apporte une tradition littéraire riche et une poésie engagée.",
    est_pays_honneur: false, auteurs_ids: [], ordre: 3, created_at: now,
  },
  {
    nom: "Cameroun", code_iso: "CM", region: "Afrique centrale",
    focus_culturel: "Carrefour culturel bilingue, le Cameroun est représenté par des auteurs de la scène contemporaine.",
    est_pays_honneur: false, auteurs_ids: [], ordre: 4, created_at: now,
  },
  {
    nom: "République Démocratique du Congo", code_iso: "CD", region: "Afrique centrale",
    focus_culturel: "La RDC porte une littérature profonde et engagée, reflet de son histoire tumultueuse.",
    est_pays_honneur: false, auteurs_ids: [], ordre: 5, created_at: now,
  },
];

// AUTEURS
const auteurs = [
  {
    nom: "Ouattara", prenom: "Anzata", slug: "anzata-ouattara", pays_id: "CI",
    biographie: "Journaliste et écrivaine à succès, auteure à l'honneur du MILA #9.",
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80",
    genre_litteraire: ["Nouvelles", "Réalisme Social"],
    oeuvres: ["Les Coups de la vie (Tome 10)"],
    est_auteur_honneur: true, created_at: now, updated_at: now,
  },
  {
    nom: "Bessora", prenom: "", slug: "bessora", pays_id: "GA",
    biographie: "Romancière franco-gabonaise, lauréate de nombreux prix internationaux.",
    photo_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80",
    genre_litteraire: ["Roman Historique", "Satire"],
    oeuvres: ["Vous, les ancêtres"],
    est_auteur_honneur: false, created_at: now, updated_at: now,
  },
  {
    nom: "Gauz", prenom: "", slug: "gauz", pays_id: "CI",
    biographie: "Photographe, scénariste et romancier, prix des libraires en France.",
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
    genre_litteraire: ["Roman Contemporain", "Critique Sociale"],
    noeuvres: ["Debout-Payé"],
    est_auteur_honneur: false, created_at: now, updated_at: now,
  },
  {
    nom: "Effah", prenom: "Charline", slug: "charline-effah", pays_id: "GA",
    biographie: "Écrivaine gabonaise explorant les destins des femmes et la transmission.",
    photo_url: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&h=400&q=80",
    genre_litteraire: ["Roman Poétique", "Féminisme"],
    oeuvres: ["La lumière du jour"],
    est_auteur_honneur: false, created_at: now, updated_at: now,
  },
  {
    nom: "Abouet", prenom: "Marguerite", slug: "marguerite-abouet", pays_id: "CI",
    biographie: "Auteure de la célèbre bande dessinée Aya de Yopougon.",
    photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80",
    genre_litteraire: ["Bande Dessinée", "Chronique Urbaine"],
    oeuvres: ["Aya de Yopougon (Tome 9)"],
    est_auteur_honneur: false, created_at: now, updated_at: now,
  },
];

// LIVRES
const livres = [
  {
    titre: "Les Coups de la vie (Tome 10)", auteur_id: "", auteur_nom: "Anzata Ouattara",
    editeur: "NEI-CEDA", annee: 2025, genre: "Nouvelles",
    couverture_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&h=800&q=80",
    description: "Le dernier recueil de la série mythique d'Anzata Ouattara, dressant le portrait saisissant de destins croisés à Abidjan.",
    featured: true, created_at: now,
  },
  {
    titre: "Vous, les ancêtres", auteur_id: "", auteur_nom: "Bessora",
    editeur: "Gallimard", annee: 2024, genre: "Roman Historique",
    couverture_url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&h=800&q=80",
    description: "Une épopée ironique et poignante qui questionne le passé colonial et la transmission de la mémoire.",
    featured: true, created_at: now,
  },
  {
    titre: "Debout-Payé", auteur_id: "", auteur_nom: "Gauz",
    editeur: "Le Nouvel Attila", annee: 2014, genre: "Roman",
    couverture_url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&h=800&q=80",
    description: "Un regard clinique et satirique sur le consumérisme français et la condition d'immigré à Paris.",
    featured: true, created_at: now,
  },
  {
    titre: "La lumière du jour", auteur_id: "", auteur_nom: "Charline Effah",
    editeur: "Emmanuelle Collas", annee: 2023, genre: "Roman",
    couverture_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&h=800&q=80",
    description: "Le combat d'une femme gabonaise qui cherche à reconstruire son avenir entre l'Afrique et l'Europe.",
    featured: true, created_at: now,
  },
];

// PARTENAIRES
const partenaires = [
  {
    nom: "Ministère de la Culture et de la Francophonie", logo_url: "/images/part-1.svg",
    site_url: "https://culture.gouv.ci", categorie: "institutionnel", ordre: 1, actif: true, created_at: now,
  },
  {
    nom: "Mairie de Port-Bouët", logo_url: "/images/part-2.svg",
    site_url: "https://portbouet.ci", categorie: "institutionnel", ordre: 2, actif: true, created_at: now,
  },
  {
    nom: "Fondation Orange Côte d'Ivoire", logo_url: "/images/part-3.svg",
    site_url: "https://orange.ci", categorie: "principal", ordre: 3, actif: true, created_at: now,
  },
  {
    nom: "RTI (Radiodiffusion Télévision Ivoirienne)", logo_url: "/images/part-4.svg",
    site_url: "https://rti.ci", categorie: "media", ordre: 4, actif: true, created_at: now,
  },
];

// PROGRAMME OFFICIEL MILA 2026
const makeTS = (d, h, m = 0) => Timestamp.fromDate(new Date(2026, 6, d, h, m));

const activites = [
  // ===========================
  // 03 JUILLET
  // ===========================
  {
    titre: "Conférence de presse",
    type: "conference",
    description: "Conférence de presse officielle de lancement du MILA 2026.",
    date_debut: makeTS(3, 10),
    date_fin: makeTS(3, 11, 30),
    lieu: "Bibliothèque Hortense Aka-Anghui de Port-Bouët",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },

  // ===========================
  // 18 JUILLET
  // ===========================
  {
    titre: "Concours de dictée et de lecture - Prix WORILAGNON",
    type: "concours",
    description: "Concours de dictée et de lecture destiné aux lycées et collèges.",
    date_debut: makeTS(18, 9),
    date_fin: makeTS(18, 14),
    lieu: "Abobo",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },

  // ===========================
  // 22 JUILLET
  // ===========================
  {
    titre: "Accueil et hébergement des délégations",
    type: "accueil",
    description: "Accueil officiel des délégations internationales et installation dans les hôtels partenaires.",
    date_debut: makeTS(22, 7),
    date_fin: makeTS(22, 23, 59),
    lieu: "AERIA Port-Bouët / Gares routières / Hôtels partenaires",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Dîner et conférence de presse de bienvenue",
    type: "conference",
    description: "Dîner officiel de bienvenue suivi d'une conférence de presse.",
    date_debut: makeTS(22, 19),
    date_fin: makeTS(22, 21, 30),
    lieu: "Résidence Hôtel A LA MAISON",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },

  // ===========================
  // 23 JUILLET - RILIFA
  // ===========================
  {
    titre: "Exposition et activités culturelles",
    type: "exposition",
    description: "Expositions, stands et animations du RILIFA.",
    date_debut: makeTS(23, 8, 30),
    date_fin: makeTS(23, 16, 30),
    lieu: "Bibliothèque Hortense Aka-Anghui",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Table ronde - Maternité, carrière et création",
    type: "table_ronde",
    description: "Maternité, carrière et création : le livre, miroir des équilibres impossibles ?",
    date_debut: makeTS(23, 9),
    date_fin: makeTS(23, 10, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Danielle GONAI",
      "Damaris NGUILLY-ALLOGO",
      "Marjama KOUROUMA",
      "Frédéric TOUSSOUKPE"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Conversation - Les défis de la femme contemporaine",
    type: "conversation",
    description: "Les défis de la femme contemporaine face aux attentes sociétales.",
    date_debut: makeTS(23, 10, 30),
    date_fin: makeTS(23, 11, 45),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Donna Célimène KUMBE NGOME",
      "Aminata CISSE",
      "Vanessa MBOUKE",
      "JC Bob"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Présentation de livres",
    type: "presentation_livre",
    description: "Présentation de livres par quatre auteures.",
    date_debut: makeTS(23, 10),
    date_fin: makeTS(23, 11, 30),
    lieu: "Salle B",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Rencontre - Matriarcat et transmission",
    type: "rencontre",
    description: "Matriarcat et transmission : ce que les futures générations héritent de l'histoire des femmes.",
    date_debut: makeTS(23, 10),
    date_fin: makeTS(23, 11, 30),
    lieu: "Librairie Les Pépites Adjamé",
    intervenants_ids: [],
    intervenants_noms: [
      "Hermine MBAMA",
      "Diamant MONNEY",
      "Clarisse KALIVOGUI",
      "Abdala KONE"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Panel et distinctions RILIFA 2026",
    type: "distinction",
    description: "Demain se conjugue au féminin - remise des prix RILIFA 2026.",
    date_debut: makeTS(23, 14, 30),
    date_fin: makeTS(23, 16, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Assamala Amoi",
      "Mame N. DIALLO",
      "Awa Ba",
      "Angèle BASSOLE",
      "Maurille KOUDOUSSOU"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Soirée du Gabon",
    type: "soiree_culturelle",
    description: "Mots, rythmes et masques : quand la littérature gabonaise dialogue avec la musique et les arts visuels.",
    date_debut: makeTS(23, 19),
    date_fin: makeTS(23, 20),
    lieu: "Résidence Hôtel A LA MAISON",
    intervenants_ids: [],
    intervenants_noms: [
      "Délégation gabonaise",
      "Abou BAKAYOKO"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },

  // ===========================
  // 24 JUILLET - MILA JOUR 2
  // ===========================
  {
    titre: "Table ronde - Générations en dialogue",
    type: "table_ronde",
    description: "La transmission comme outil de valorisation du passé pour la jeunesse.",
    date_debut: makeTS(24, 9),
    date_fin: makeTS(24, 10, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Gal Ahmat TYERA",
      "Frédéric Herman TOUSSOUKPE",
      "Hassan Hilal SYLLA",
      "Brice KONINK",
      "DOH KOUE"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Conversation avec Anzata OUATTARA",
    type: "conversation",
    description: "Conversation avec l'auteure à l'honneur.",
    date_debut: makeTS(24, 10, 30),
    date_fin: makeTS(24, 11, 45),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Anzata OUATTARA",
      "Mame DIALLO"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Proclamation des prix MILA 2026",
    type: "distinction",
    description: "Annonce officielle des lauréats du MILA 2026.",
    date_debut: makeTS(24, 11, 50),
    date_fin: makeTS(24, 12, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Conférence d'ouverture - À la découverte du Gabon",
    type: "conference",
    description: "Conférence d'ouverture avec le pays invité d'honneur.",
    date_debut: makeTS(24, 14),
    date_fin: makeTS(24, 15, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Délégation gabonaise",
      "Fabien BANGOURA"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Cérémonie d'ouverture et remise des prix MILA 2026",
    type: "ceremonie",
    description: "Cérémonie officielle d'ouverture du MILA suivie de la remise des prix.",
    date_debut: makeTS(24, 15, 35),
    date_fin: makeTS(24, 16, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Patrick KOUTOUAN"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Café littéraire - Littérature et engagement",
    type: "cafe_litteraire",
    description: "Écrire pour guérir, écrire pour bâtir.",
    date_debut: makeTS(24, 9),
    date_fin: makeTS(24, 10, 30),
    lieu: "Salle B",
    intervenants_ids: [],
    intervenants_noms: [
      "Dr ATTIE DJOUID",
      "Constant GUIRE",
      "Abiyou PEKETOU",
      "Fraubi Amel"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Atelier de formation",
    type: "atelier",
    description: "Atelier de formation destiné aux participants du MILA.",
    date_debut: makeTS(24, 10, 35),
    date_fin: makeTS(24, 12, 30),
    lieu: "Salle B",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Conversation - L'Afrique en 2050",
    type: "conversation",
    description: "Les penseurs mènent le débat sans filtre.",
    date_debut: makeTS(24, 19),
    date_fin: makeTS(24, 20),
    lieu: "Résidence Hôtel A LA MAISON",
    intervenants_ids: [],
    intervenants_noms: [
      "Hugues BATIONO",
      "Armel OYAMA",
      "Angèle BASSOLE",
      "Lady S"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },

  // ===========================
  // 25 JUILLET - MILA JOUR 3
  // ===========================
  {
    titre: "Ouverture des stands et exposition",
    type: "exposition",
    description: "Ouverture des stands d'exposition du MILA.",
    date_debut: makeTS(25, 8, 30),
    date_fin: makeTS(25, 13),
    lieu: "Bibliothèque Hortense Aka-Anghui",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Rencontre - Bookfluenceurs",
    type: "rencontre",
    description: "À la rencontre de ceux qui font bouger le livre sur le net.",
    date_debut: makeTS(25, 9),
    date_fin: makeTS(25, 10),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Jibril Amin",
      "Lorchidée MOULENGUI",
      "Appelez-moi Yoyo",
      "Erick DIGBE"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Conférence de clôture - Le Gabon, rythmes et valeurs",
    type: "conference",
    description: "Conférence de clôture du pays invité d'honneur.",
    date_debut: makeTS(25, 10, 5),
    date_fin: makeTS(25, 11),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Délégation gabonaise",
      "Nonpaul OULAI"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Café littéraire avec Anzata OUATTARA",
    type: "cafe_litteraire",
    description: "Rencontre littéraire avec l'auteure à l'honneur.",
    date_debut: makeTS(25, 11, 5),
    date_fin: makeTS(25, 12, 30),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [
      "Anzata OUATTARA",
      "L'Orchidée MOULENGUI"
    ],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "Cérémonie de clôture du MILA 2026",
    type: "ceremonie",
    description: "Cérémonie de clôture et désignation du pays invité d'honneur du MILA 2027.",
    date_debut: makeTS(25, 12, 30),
    date_fin: makeTS(25, 13, 5),
    lieu: "Salle A",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
  {
    titre: "MILA fait sa scène",
    type: "spectacle",
    description: "Spectacle de rue, lectures publiques avec les délégations étrangères et les slameurs ivoiriens.",
    date_debut: makeTS(25, 16),
    date_fin: makeTS(25, 17),
    lieu: "Rond-point d'Abobo",
    intervenants_ids: [],
    intervenants_noms: [],
    publie: true,
    created_at: now,
    updated_at: now,
  },
];

// GALERIE
const galerie = [
  {
    url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    legende: "Séance de dédicaces & ferveur populaire dans les jardins", edition: "MILA #8",
    categorie: "ambiance", ordre: 1, publie: true, created_at: now,
  },
  {
    url: "https://images.unsplash.com/photo-1526244434292-1b157e5e58c3?auto=format&fit=crop&w=800&q=80",
    legende: "Table ronde littéraire : Écrire pour panser les maux du continent", edition: "MILA #8",
    categorie: "conference", ordre: 2, publie: true, created_at: now,
  },
  {
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    legende: "Atelier d'écriture créative et de contes pour le jeune public", edition: "MILA #7",
    categorie: "conference", ordre: 3, publie: true, created_at: now,
  },
  {
    url: "https://images.unsplash.com/photo-1513301358391-13741d476c53?auto=format&fit=crop&w=800&q=80",
    legende: "Remise officielle du Grand Prix MILA du Livre d'Or", edition: "MILA #7",
    categorie: "distinction", ordre: 4, publie: true, created_at: now,
  },
  {
    url: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80",
    legende: "Conférence inaugurale — Littérature et identité africaine", edition: "MILA #8",
    categorie: "conference", ordre: 5, publie: true, created_at: now,
  },
  {
    url: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
    legende: "Exposition des œuvres plastiques des artistes invités", edition: "MILA #7",
    categorie: "exposition", ordre: 6, publie: true, created_at: now,
  },
];

// RÔLES / INTERVENANTS
const roles = [
  {
    personne_nom: "Yao Kouadio", personne_email: "yao.k@mila.ci",
    type: "intervenant_institutionnel", statut: "confirme",
    accreditation: true, activites_ids: [], notes: "Commissaire Général du MILA", created_at: now,
  },
  {
    personne_nom: "Aïssa Diallo", personne_email: "aissa.d@mila.ci",
    type: "animateur", statut: "confirme",
    accreditation: true, activites_ids: [], notes: "Coordinatrice Programmation", created_at: now,
  },
  {
    personne_nom: "Koffi Serge", personne_email: "serge.k@mila.ci",
    type: "staff", statut: "confirme",
    accreditation: true, activites_ids: [], notes: "Trésorier Principal", created_at: now,
  },
  {
    personne_nom: "Emeka Christian", personne_email: "emeka.c@mila.ci",
    type: "benevole", statut: "en_attente",
    accreditation: false, activites_ids: [], notes: "Chargé de Relation Médias", created_at: now,
  },
  {
    personne_nom: "Anzata Ouattara",
    type: "auteur_invite", statut: "confirme",
    accreditation: true, activites_ids: [], notes: "Auteure à l'honneur MILA #9", created_at: now,
  },
  {
    personne_nom: "Bessora",
    type: "auteur_invite", statut: "confirme",
    accreditation: true, activites_ids: [], created_at: now,
  },
  {
    personne_nom: "Gauz",
    type: "auteur_invite", statut: "confirme",
    accreditation: true, activites_ids: [], created_at: now,
  },
  {
    personne_nom: "Charline Effah",
    type: "auteur_invite", statut: "confirme",
    accreditation: true, activites_ids: [], created_at: now,
  },
  {
    personne_nom: "Marguerite Abouet",
    type: "auteur_invite", statut: "confirme",
    accreditation: true, activites_ids: [], created_at: now,
  },
  {
    personne_nom: "Dr. Koné Ibrahim",
    type: "membre_jury", statut: "confirme",
    accreditation: true, activites_ids: [], notes: "Président du jury Grand Prix MILA", created_at: now,
  },
];

// ── SEED ──────────────────────────────────────────────────────────────────────
async function main() {
  console.log("🚀 Démarrage du seed Firestore MILA...\n");

  // Auteur honneur = document unique avec id fixe "current"
  console.log('📦 Seeding "auteur_honneur"...');
  await setDoc(doc(db, "auteur_honneur", "current"), auteurHonneur);
  console.log("  ✅ 1 document inséré\n");

  await seed("pays_invites", paysInvites);
  await seed("auteurs", auteurs);
  await seed("livres", livres);
  await seed("partenaires", partenaires);
  await seed("programme", activites);
  await seed("galerie", galerie);
  await seed("roles", roles);

  console.log("✨ Seed terminé avec succès !");
  console.log("   Ouvre Firebase Console → Firestore pour vérifier les collections.\n");
  process.exit(0);
}

main().catch(e => { console.error("❌ Erreur seed :", e.message); process.exit(1); });
