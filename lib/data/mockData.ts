export interface Auteur {
  id: string;
  name: string;
  slug: string;
  country: string;
  bio: string;
  fullBio: string;
  avatar: string;
  featuredBook: string;
  genre: string;
}

export interface Session {
  id: string;
  title: string;
  type: 'Conférence' | 'Table ronde' | 'Atelier' | 'Dédicace' | 'Performance';
  day: 1 | 2 | 3; // 23, 24, 25 Juillet 2026
  time: string;
  location: string;
  speakers: string[]; // Names or IDs of speakers
  description: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  cover: string;
  summary: string;
}

export interface BlogOrNews {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: 'Actualité' | 'Blog';
  image: string;
}

export interface Partenaire {
  id: string;
  name: string;
  type: 'Platine' | 'Or' | 'Argent' | 'Média';
  logo: string;
  description: string;
}

export interface PrixMila {
  id: string;
  name: string;
  description: string;
  nominees: { book: string; author: string }[];
  winner2025?: string;
}

export interface GalerieItem {
  id: string;
  title: string;
  year: string;
  image: string;
}

export const mockAuteurs: Auteur[] = [
  {
    id: 'anzata',
    name: 'Anzata Ouattara',
    slug: 'anzata-ouattara',
    country: 'Côte d\'Ivoire',
    bio: 'Journaliste et écrivaine à succès, auteure à l\'honneur du MILA #9.',
    fullBio: 'Anzata Ouattara est une journaliste et écrivaine ivoirienne célèbre pour sa série de recueils de nouvelles intitulée "Les coups de la vie", relatant avec réalisme les aléas du quotidien en Afrique de l\'Ouest. Elle est l\'invitée d\'honneur de cette 9ème édition.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
    featuredBook: 'Les Coups de la vie (Tome 10)',
    genre: 'Nouvelles / Réalisme Social'
  },
  {
    id: 'bessora',
    name: 'Bessora',
    slug: 'bessora',
    country: 'Gabon',
    bio: 'Romancière franco-gabonaise, lauréate de nombreux prix internationaux.',
    fullBio: 'Bessora, née en Belgique d\'un père diplomate gabonais et d\'une mère helvéto-polonaise, est une figure incontournable de la littérature africaine contemporaine. Ses romans abordent l\'identité, l\'exil et l\'histoire coloniale avec ironie et mordant.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80',
    featuredBook: 'Vous, les ancêtres',
    genre: 'Roman Historique / Satire'
  },
  {
    id: 'gauz',
    name: 'Gauz',
    slug: 'gauz',
    country: 'Côte d\'Ivoire',
    bio: 'Photographe, scénariste et romancier, prix des libraires en France.',
    fullBio: 'Armand Patrick Gbaka-Brede, dit Gauz, est un écrivain ivoirien vivant en France. Son premier roman "Debout-Payé", publié en 2014, a connu un immense succès critique pour sa peinture acerbe du travail précaire vu par un vigile africain à Paris.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    featuredBook: 'Debout-Payé',
    genre: 'Roman Contemporain / Critique Sociale'
  },
  {
    id: 'charline-effah',
    name: 'Charline Effah',
    slug: 'charline-effah',
    country: 'Gabon',
    bio: 'Écrivaine gabonaise explorant les destins des femmes et la transmission.',
    fullBio: 'Charline Effah est une écrivaine gabonaise résidant en France. Docteure en lettres modernes, son écriture poétique et engagée se concentre sur l\'émancipation féminine, la quête de liberté et les fractures générationnelles en Afrique centrale.',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&h=400&q=80',
    featuredBook: 'La lumière du jour',
    genre: 'Roman Poétique / Féminisme'
  },
  {
    id: 'marguerite-abouet',
    name: 'Marguerite Abouet',
    slug: 'marguerite-abouet',
    country: 'Côte d\'Ivoire',
    bio: 'Auteure de la célèbre bande dessinée "Aya de Yopougon".',
    fullBio: 'Marguerite Abouet est une scénariste de bande dessinée ivoirienne connue mondialement pour sa série "Aya de Yopougon", illustrée par Clément Oubrerie. Elle y dépeint la vie quotidienne à Abidjan à la fin des années 1970 avec humour et tendresse.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
    featuredBook: 'Aya de Yopougon (Tome 9)',
    genre: 'Bande Dessinée / Chronique Urbaine'
  }
];

export const mockBooks: Book[] = [
  {
    id: 'bk-1',
    title: 'Les Coups de la vie (Tome 10)',
    author: 'Anzata Ouattara',
    category: 'Nouvelles',
    price: 5000,
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&h=800&q=80',
    summary: 'Le dernier recueil de la série mythique d\'Anzata Ouattara, dressant le portrait saisissant de destins croisés à Abidjan, entre espoir, trahison et résilience.'
  },
  {
    id: 'bk-2',
    title: 'Vous, les ancêtres',
    author: 'Bessora',
    category: 'Roman Historique',
    price: 8500,
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&h=800&q=80',
    summary: 'Une épopée ironique et poignante qui questionne le passé colonial et la transmission de la mémoire à travers les générations de la côte équatoriale.'
  },
  {
    id: 'bk-3',
    title: 'Debout-Payé',
    author: 'Gauz',
    category: 'Roman',
    price: 6000,
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&h=800&q=80',
    summary: 'Un regard clinique, satirique et d\'une drôlerie féroce sur le consumérisme français et la condition d\'immigré à Paris, à travers les yeux d\'un vigile.'
  },
  {
    id: 'bk-4',
    title: 'La lumière du jour',
    author: 'Charline Effah',
    category: 'Roman',
    price: 7000,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&h=800&q=80',
    summary: 'Le combat d\'une femme gabonaise qui cherche à reconstruire son avenir à cheval entre l\'Afrique et l\'Europe en refusant les dictats de la tradition.'
  }
];

export const mockSessions: Session[] = [
  {
    id: 'sess-101',
    title: 'Cérémonie d\'Ouverture & Hommage au Gabon',
    type: 'Performance',
    day: 1,
    time: '09h00 - 11h00',
    location: 'Grande Salle Hortense Aka-Anghui',
    speakers: ['Anzata Ouattara', 'Bessora', 'Délégation Culturelle du Gabon'],
    description: 'Ouverture officielle de la 9e édition du MILA. Discours inauguraux, prestations musicales traditionnelles du Gabon et lecture de textes phares.'
  },
  {
    id: 'sess-102',
    title: 'Écrire l\'exil et la double identité',
    type: 'Table ronde',
    day: 1,
    time: '14h30 - 16h00',
    location: 'Espace Agora du Livre',
    speakers: ['Bessora', 'Charline Effah'],
    description: 'Débat autour de la notion d\'ancrage littéraire quand on écrit depuis la diaspora. Comment le Gabon et l\'Afrique subsaharienne habitent l\'imaginaire des auteurs.'
  },
  {
    id: 'sess-201',
    title: 'Atelier d\'écriture créative pour jeunes auteurs',
    type: 'Atelier',
    day: 2,
    time: '10h00 - 12h30',
    location: 'Salle de Conférence 2',
    speakers: ['Anzata Ouattara'],
    description: 'Une séance pratique animée par Anzata Ouattara pour apprendre à structurer un récit court à partir de faits réels ou d\'anecdotes vécues.'
  },
  {
    id: 'sess-202',
    title: 'Humour et satire sociale comme miroirs politiques',
    type: 'Conférence',
    day: 2,
    time: '15h00 - 16h30',
    location: 'Espace Agora du Livre',
    speakers: ['Gauz', 'Bessora'],
    description: 'De Debout-Payé aux satires historiques de Bessora, comment l\'humour permet de déconstruire le discours dominant avec élégance et efficacité.'
  },
  {
    id: 'sess-301',
    title: 'Bande dessinée en Afrique : De Aya de Yopougon aux nouveaux héros',
    type: 'Table ronde',
    day: 3,
    time: '11h00 - 12h30',
    location: 'Espace Jeunesse & BD',
    speakers: ['Marguerite Abouet', 'Gauz'],
    description: 'Analyse du marché de la BD et du roman graphique en Côte d\'Ivoire et en Afrique centrale. Nouveaux formats de diffusion et enjeux de l\'édition locale.'
  },
  {
    id: 'sess-302',
    title: 'Session de dédicaces collectives et clôture festive',
    type: 'Dédicace',
    day: 3,
    time: '15h30 - 18h00',
    location: 'Jardins de la Bibliothèque Aka-Anghui',
    speakers: ['Tous les auteurs'],
    description: 'Rencontre privilégiée avec le public, signatures d\'ouvrages et cocktail de clôture animé par des performances artistiques interdisciplinaires.'
  }
];

export const mockBlogOrNews: BlogOrNews[] = [
  {
    id: 'art-1',
    title: 'Le Gabon à l\'honneur de la 9e édition',
    excerpt: 'Découvrez la programmation spéciale dédiée à la délégation gabonaise cette année.',
    content: 'Cette année, le MILA met à l\'honneur la littérature et les arts du Gabon. Une délégation d\'auteurs, de musiciens et de plasticiens fera le déplacement pour présenter les richesses de la côte d\'Or. À travers des conférences, des tables rondes et des ateliers de contes traditionnels, découvrez comment les créateurs gabonais visualisent le passé pour réinventer leur futur.',
    date: '20 Mai 2026',
    author: 'Comité MILA',
    category: 'Actualité',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 'art-2',
    title: 'Lancement du Grand Prix MILA 2026',
    excerpt: 'Les jurys ont dévoilé la sélection officielle pour les trois catégories phares.',
    content: 'Le Grand Prix MILA du Livre d\'Or est l\'une des distinctions les plus attendues de l\'année littéraire en Côte d\'Ivoire. Le comité a dévoilé la liste des nominés pour l\'édition 2026. Parmi eux, deux auteurs gabonais et trois ivoiriens s\'affrontent pour remporter le trophée de la meilleure œuvre de fiction.',
    date: '15 Mai 2026',
    author: 'Secrétariat Général',
    category: 'Actualité',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 'art-3',
    title: 'Pourquoi la littérature ivoirienne séduit le monde',
    excerpt: 'De Gauz à Anzata Ouattara, analyse d\'une écriture réaliste qui s\'exporte de plus en plus.',
    content: 'La littérature ivoirienne connaît un essor fulgurant. Ses secrets ? Une liberté de ton exceptionnelle, une langue vivante qui s\'imprègne de l\'humour et du parlé abidjanais, et des récits ancrés dans le social qui touchent à l\'universel. Cet article explore la genèse de cet engouement mondial pour nos écrivains.',
    date: '08 Mai 2026',
    author: 'Yassin Diallo (Critique Littéraire)',
    category: 'Blog',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&h=500&q=80'
  }
];

export const mockPartenaires: Partenaire[] = [
  {
    id: 'part-1',
    name: 'Ministère de la Culture et de la Francophonie',
    type: 'Platine',
    logo: '/images/part-1.svg',
    description: 'Soutien institutionnel majeur pour la promotion de la lecture et du livre en Côte d\'Ivoire.'
  },
  {
    id: 'part-2',
    name: 'Mairie de Port-Bouët',
    type: 'Platine',
    logo: '/images/part-2.svg',
    description: 'Partenaire hôte, accueillant le festival à la Bibliothèque Hortense Aka-Anghui.'
  },
  {
    id: 'part-3',
    name: 'Fondation Orange Côte d\'Ivoire',
    type: 'Or',
    logo: '/images/part-3.svg',
    description: 'Mécène pour la vulgarisation de la culture numérique et l\'accès aux livres.'
  },
  {
    id: 'part-4',
    name: 'RTI (Radiodiffusion Télévision Ivoirienne)',
    type: 'Média',
    logo: '/images/part-4.svg',
    description: 'Partenaire média officiel assurant la couverture télévisuelle et radio du salon.'
  }
];

export const mockPrixMila: PrixMila[] = [
  {
    id: 'prix-1',
    name: 'Grand Prix MILA du Livre d\'Or',
    description: 'Récompense le meilleur roman d\'Afrique subsaharienne publié dans les 12 derniers mois.',
    nominees: [
      { book: 'Vous, les ancêtres', author: 'Bessora' },
      { book: 'La lumière du jour', author: 'Charline Effah' },
      { book: 'Debout-Payé', author: 'Gauz' }
    ],
    winner2025: 'L\'Empire des Nègres Marrons (Guy-Serge)'
  },
  {
    id: 'prix-2',
    name: 'Prix MILA de la Jeune Révélation',
    description: 'Destiné à encourager un premier roman écrit par un auteur de moins de 35 ans.',
    nominees: [
      { book: 'Abidjan blues', author: 'Koffi Franck' },
      { book: 'Des cris sous la mangrove', author: 'Mariana Ondo' }
    ],
    winner2025: 'Le Chant des Pygmées (Amélie Mba)'
  }
];

export const mockGalerie: GalerieItem[] = [
  { id: 'gal-1', title: 'Séance de dédicaces & ferveur populaire dans les jardins', year: 'MILA 2025', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-2', title: 'Table ronde littéraire : "Écrire pour panser les maux du continent"', year: 'MILA 2025', image: 'https://images.unsplash.com/photo-1526244434292-1b157e5e58c3?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-3', title: 'Atelier d\'écriture créative et de contes pour le jeune public', year: 'MILA 2024', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80' },
  { id: 'gal-4', title: 'Remise officielle du Grand Prix MILA du Livre d\'Or', year: 'MILA 2024', image: 'https://images.unsplash.com/photo-1513301358391-13741d476c53?auto=format&fit=crop&w=800&q=80' }
];

// Local storage keys and mock registrations
export const MOCK_REGISTRATIONS_KEY = 'mila_registrations';

export interface Registration {
  id: string;
  name: string;
  email: string;
  ticket: 'standard' | 'pro' | 'vip';
  status: 'validé' | 'suspendu' | 'en attente';
  date: string;
}

export const defaultRegistrations: Registration[] = [
  { id: 'reg-001', name: 'Emeka Koffi', email: 'emeka.koffi@example.com', ticket: 'standard', status: 'validé', date: '2026-05-20' },
  { id: 'reg-002', name: 'Marie-Laure Ondo', email: 'ml.ondo@gabonculture.ga', ticket: 'pro', status: 'validé', date: '2026-05-22' },
  { id: 'reg-003', name: 'Jean-Luc Gnagbo', email: 'jl.gnagbo@abidjan.ci', ticket: 'vip', status: 'en attente', date: '2026-05-24' },
  { id: 'reg-004', name: 'Awa Touré', email: 'awatoure@africa-reads.org', ticket: 'pro', status: 'validé', date: '2026-05-25' },
  { id: 'reg-005', name: 'Marc Boni', email: 'm.boni@example.com', ticket: 'standard', status: 'suspendu', date: '2026-05-26' }
];

export function getStoredRegistrations(): Registration[] {
  if (typeof window === 'undefined') return defaultRegistrations;
  try {
    const stored = localStorage.getItem(MOCK_REGISTRATIONS_KEY);
    if (!stored) {
      localStorage.setItem(MOCK_REGISTRATIONS_KEY, JSON.stringify(defaultRegistrations));
      return defaultRegistrations;
    }
    return JSON.parse(stored);
  } catch (e) {
    return defaultRegistrations;
  }
}

export function saveRegistrations(regs: Registration[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MOCK_REGISTRATIONS_KEY, JSON.stringify(regs));
  } catch (e) {
    console.error('Failed to save registrations in localStorage', e);
  }
}

// ─── Participants par édition ───────────────────────────────────────────
export const PARTICIPANTS_KEY = 'mila_participants_editions';

export interface ParticipantsEdition {
  id: string;
  edition: string; // e.g. "MILA #9"
  year: number;    // e.g. 2026
  count: number;   // e.g. 3500
}

export const defaultParticipantsEditions: ParticipantsEdition[] = [
  { id: 'pe-1', edition: 'MILA #7', year: 2024, count: 2800 },
  { id: 'pe-2', edition: 'MILA #8', year: 2025, count: 3200 },
];

export function getParticipantsEditions(): ParticipantsEdition[] {
  if (typeof window === 'undefined') return defaultParticipantsEditions;
  try {
    const stored = localStorage.getItem(PARTICIPANTS_KEY);
    if (!stored) {
      localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(defaultParticipantsEditions));
      return defaultParticipantsEditions;
    }
    return JSON.parse(stored);
  } catch { return defaultParticipantsEditions; }
}

export function saveParticipantsEditions(data: ParticipantsEdition[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(data));
}

// ─── Mot du Commissaire ─────────────────────────────────────────────────
export const MOT_COMMISSAIRE_KEY = 'mila_mot_commissaire';

export interface MotCommissaire {
  edition: string;
  year: number;
  authorName: string;
  authorTitle: string;
  message: string;
  updatedAt: string;
}

export const defaultMotCommissaire: MotCommissaire = {
  edition: 'MILA #9',
  year: 2026,
  authorName: 'Yao Kouadio',
  authorTitle: 'Commissaire Général du MILA',
  message: "Le Meeting International du Livre et des Arts Associés est bien plus qu'un salon : c'est un espace de convergence des imaginaires, un lieu où les mots deviennent ponts entre les cultures. Pour cette 9ème édition, nous célébrons les voix de la littérature africaine dans toute leur diversité. Bienvenue à tous.",
  updatedAt: new Date().toISOString(),
};

export function getMotCommissaire(): MotCommissaire {
  if (typeof window === 'undefined') return defaultMotCommissaire;
  try {
    const stored = localStorage.getItem(MOT_COMMISSAIRE_KEY);
    if (!stored) {
      localStorage.setItem(MOT_COMMISSAIRE_KEY, JSON.stringify(defaultMotCommissaire));
      return defaultMotCommissaire;
    }
    return JSON.parse(stored);
  } catch { return defaultMotCommissaire; }
}

export function saveMotCommissaire(data: MotCommissaire) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MOT_COMMISSAIRE_KEY, JSON.stringify(data));
}

// ─── Auteur à l'Honneur ─────────────────────────────────────────────────
export const AUTEUR_HONNEUR_KEY = 'mila_auteur_honneur';

export interface AuteurHonneur {
  name: string;
  slug: string;
  title: string;
  bio: string;
  quote: string;
  photo: string;
  edition: string;
  country: string;
}

export const defaultAuteurHonneur: AuteurHonneur = {
  name: 'Anzata Ouattara',
  slug: 'anzata-ouattara',
  title: 'Écrivaine à l\'honneur',
  bio: 'Journaliste et écrivaine ivoirienne célèbre pour sa série de recueils de nouvelles « Les Coups de la vie », Anzata Ouattara est une voix incontournable de la littérature ouest-africaine contemporaine. Ses récits réalistes peignent avec tendresse et acuité les destins croisés de femmes et d\'hommes face aux aléas du quotidien à Abidjan.',
  quote: '#On va faire ça zoo!!!',
  photo: '/img/mila2.jpeg',
  edition: 'MILA #9',
  country: 'Côte d\'Ivoire',
};

export function getAuteurHonneur(): AuteurHonneur {
  if (typeof window === 'undefined') return defaultAuteurHonneur;
  try {
    const stored = localStorage.getItem(AUTEUR_HONNEUR_KEY);
    if (!stored) {
      localStorage.setItem(AUTEUR_HONNEUR_KEY, JSON.stringify(defaultAuteurHonneur));
      return defaultAuteurHonneur;
    }
    return JSON.parse(stored);
  } catch { return defaultAuteurHonneur; }
}

export function saveAuteurHonneur(data: AuteurHonneur) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUTEUR_HONNEUR_KEY, JSON.stringify(data));
}
