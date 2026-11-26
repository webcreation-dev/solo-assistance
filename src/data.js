/* =========================================================
   Contenus du site — Société d'assistance aux personnes vivant seules au Togo
   Tout le texte du site est ici : modifier ce fichier suffit à changer les contenus.
   ========================================================= */

// Nom affiché dans les textes (le logo, lui, n'est pas modifié)
export const BRAND = 'Solo Assistance'
export const SLOGAN = 'Briser la solitude, renforcer le lien'

/* Transforme un titre en adresse lisible : "Santé : le suivi" -> "sante-le-suivi" */
export const slugify = (str) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const mapsEmbed = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=13&output=embed`
export const mapsDirections = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`

// Coordonnées provisoires — à remplacer par les vraies
export const CONTACT = {
  phone: '+228 90 00 00 00',
  email: 'contact@soloassistance.tg',
}

// `to` = vraie page (route) ; sinon ancre sur l'accueil
export const NAV_LINKS = [
  { label: 'Accueil', to: '/' },
  { label: 'Qui sommes-nous', to: '/a-propos' },
  { label: 'Nos formules', to: '/formules' },
  { label: 'Conseils', to: '/actualites' },
  { label: 'Ressources', to: '/documents' },
  { label: 'Recrutement', to: '/emplois' },
]
export const NAV_CTA = { label: 'Être rappelé', to: '/contact' }

/* Réseaux sociaux — renseigner les adresses des vraies pages (laisser vide tant qu'elles n'existent pas) */
export const SOCIAL_LINKS = { facebook: '', instagram: '', linkedin: '', youtube: '', tiktok: '' }

/* Villes d'intervention (plan opérationnel : pilote à Lomé, puis Aného et Kara).
   `flag` = drapeau affiché, `city` = ligne d'info, `map` = adresse pour Google Maps. */
export const CITIES = [
  { code: 'lome', flag: 'tg', name: 'Lomé', city: 'Lancement pilote – mars 2026', phone: '+228 90 00 00 00', map: 'Lomé, Togo' },
  { code: 'aneho', flag: 'tg', name: 'Aného', city: 'Extension régionale – phase 2', phone: '+228 90 00 00 00', map: 'Aného, Togo' },
  { code: 'kara', flag: 'tg', name: 'Kara', city: 'Extension régionale – phase 2', phone: '+228 90 00 00 00', map: 'Kara, Togo' },
]
export const cityName = (code) => CITIES.find((c) => c.code === code)?.name

export const HERO_SLIDES = [
  {
    image: '/images/home-lien.jpg',
    title: ['Briser', 'la solitude,', 'renforcer le '],
    highlight: 'lien',
    text: 'Une présence attentive pour les personnes qui vivent seules au Togo : appels réguliers, visites et assistance 24h/24.',
    cta: 'Découvrir nos formules',
    to: '/formules',
  },
  {
    image: '/images/hero-telephone.jpg',
    position: 'right center',
    title: ['Une présence', 'rassurante,', 'de jour comme de '],
    highlight: 'nuit',
    text: 'Une assistance téléphonique 24h/24 et une coordination médicale avec nos médecins et cliniques partenaires.',
    cta: 'Être rappelé',
    to: '/contact',
  },
  {
    image: '/images/hero-medical.jpg',
    position: 'center 30%',
    title: ['Un suivi médical', 'attentif,', 'directement à '],
    highlight: 'domicile',
    text: 'Consultations à domicile, suivi de la tension et coordination avec nos médecins et cliniques partenaires.',
    cta: 'Accompagnement médical',
    to: '/formules#formations',
  },
  {
    image: '/images/hero-serein.jpg',
    position: 'center 30%',
    title: ['Vieillir', 'chez soi,', 'entouré et '],
    highlight: 'serein',
    text: 'Visites, compagnie, courses et aide ménagère : nous vous aidons à rester chez vous, en toute sérénité.',
    cta: 'Nos services à la carte',
    to: '/formules#formations',
  },
]

export const ABOUT_POINTS = [
  'Appels réguliers et assistance téléphonique 24h/24',
  'Visites à domicile, compagnie et écoute',
  'Coordination médicale et consultations à domicile',
  'Courses, aide ménagère et services du quotidien',
]

/* Section "Nos services" de l'accueil : les 3 formules + services à la carte + partenaires */
export const SERVICES = [
  {
    variant: 'navy',
    title: 'Pack Sérénité',
    text: 'Des appels périodiques et des visites au choix, avec une assistance téléphonique disponible 24h/24.',
    tags: ['Appels chaque semaine, mois ou trimestre', 'Visites au choix', 'Assistance téléphonique 24h/24'],
  },
  {
    variant: 'lime',
    title: 'Pack Confort',
    text: 'Tout le Pack Sérénité, avec en plus des visites mensuelles et la coordination médicale.',
    tags: ['Tout le Pack Sérénité', 'Visites mensuelles', 'Coordination médicale'],
  },
  {
    variant: 'white',
    title: 'Pack Premium',
    text: 'Tout le Pack Confort, avec des capteurs connectés et un accompagnement personnalisé.',
    tags: ['Tout le Pack Confort', 'Capteurs connectés', 'Accompagnement personnalisé'],
  },
  {
    variant: 'navy',
    title: 'Services à la carte',
    text: 'Des services en complément de votre formule, selon les besoins du moment.',
    tags: [
      'Courses diverses',
      'Services domestiques',
      'Accompagnement médical',
      'Accompagnement psychologique',
      'Compagnie et écoute',
      'Accompagnement spirituel',
    ],
  },
  {
    variant: 'lime',
    title: 'Partenaires & institutions',
    text: 'Mairies, centres de santé, ONG : travaillons ensemble pour accompagner les personnes isolées.',
    tags: ['Mairies', 'Centres de santé', 'ONG locales', 'Cliniques partenaires'],
  },
]

/* Section "Nos services à la carte" de l'accueil (anciennement "formations") */
export const FORMATIONS = [
  {
    image: '/images/carte-courses.jpg',
    title: 'Courses diverses',
    text: 'Achats au marché, retrait de commandes au restaurant, opérations à la banque, retrait de linge au pressing.',
  },
  {
    image: '/images/carte-domestique.jpg',
    title: 'Services domestiques',
    text: 'Repassage des habits et aide ménagère ponctuelle, pour un intérieur entretenu sans effort.',
  },
  {
    image: '/images/carte-medical.jpg',
    title: 'Accompagnement médical',
    text: 'Consultations à domicile avec nos médecins et cliniques partenaires.',
  },
  {
    image: '/images/carte-psychologique.jpg',
    title: 'Accompagnement psychologique',
    text: 'Un soutien assuré par des psychologues et psychanalystes partenaires.',
  },
  {
    image: '/images/carte-compagnie.jpg',
    title: 'Compagnie et écoute',
    text: 'Une présence humaine et chaleureuse, quand le besoin s’en fait sentir.',
  },
  {
    image: '/images/carte-spirituel.jpg',
    title: 'Accompagnement spirituel',
    text: 'Un accompagnement proposé en collaboration avec des responsables religieux.',
  },
]

export const NEWS = [
  {
    image: '/images/post-calin.jpg',
    category: 'Vie de la société',
    date: '19 novembre 2026',
    title: 'Lomé : un premier bilan de notre phase pilote',
    text: 'Appels, visites, coordination médicale : ce que nous ont appris nos premiers mois aux côtés des personnes accompagnées.',
  },
  {
    image: '/images/post-sortir.jpg',
    category: 'Bien vivre seul',
    date: '16 novembre 2026',
    title: 'Cinq gestes simples pour rompre l’isolement',
    text: 'Garder un rythme, appeler ses proches, sortir un peu chaque jour : des habitudes qui changent le quotidien.',
  },
  {
    image: '/images/post-tension.jpg',
    category: 'Santé & prévention',
    date: '13 novembre 2026',
    title: 'Santé : pourquoi un suivi régulier change tout',
    text: 'Un appel ou une visite régulière permet de repérer tôt les signes qui doivent alerter.',
  },
]

export const CONTACT_STEPS = [
  { title: 'Vous nous contactez', text: 'Par le formulaire ou par téléphone, pour vous ou pour un proche.' },
  { title: 'Un conseiller vous rencontre', text: 'Il évalue les besoins et vous aide à choisir la formule.', avatar: '/images/conseillere.jpg' },
  { title: 'L’accompagnement commence', text: 'Appels, visites et services se mettent en place.' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'La société',
    links: [
      { label: 'Qui sommes-nous', to: '/a-propos' },
      { label: 'Nos formules', to: '/formules' },
      { label: 'Services à la carte', to: '/formules#formations' },
      { label: 'Conseils', to: '/actualites' },
      { label: 'Être rappelé', to: '/contact' },
      { label: 'Recrutement', to: '/emplois' },
    ],
  },
  {
    title: 'Nos formules',
    links: [
      { label: 'Pack Sérénité', to: '/formules#services' },
      { label: 'Pack Confort', to: '/formules#services' },
      { label: 'Pack Premium', to: '/formules#services' },
      { label: 'Pour qui ?', to: '/formules#pour-qui' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Documents', to: '/documents' },
      { label: 'Guides pratiques', to: '/documents', plain: true },
      { label: 'Conditions d’abonnement', to: '/documents', plain: true },
      { label: 'Liens utiles', to: '/documents#liens-utiles' },
    ],
  },
  {
    title: 'Liens utiles',
    links: [
      { label: 'Ministère de la Santé', href: 'https://sante.gouv.tg' },
      { label: 'INAM (assurance maladie)', href: 'https://inam.tg' },
      { label: 'CNSS Togo', href: 'https://cnss.tg' },
    ],
  },
]

/* ---------- À propos ---------- */
export const VALUES = [
  {
    title: 'Notre mission',
    text: 'Briser la solitude des personnes qui vivent seules en leur offrant sécurité, suivi de santé et lien social.',
  },
  {
    title: 'Notre vision',
    text: "Devenir un modèle d'accompagnement reproductible au Togo et dans d'autres pays d'Afrique de l'Ouest.",
  },
  {
    title: 'Nos valeurs',
    text: 'Écoute, respect, fiabilité et confidentialité dans chacune de nos interventions.',
  },
]

/* ---------- Offres d'emploi ---------- */
export const JOB_DOMAINS = ['Accompagnement social', 'Aide à domicile', 'Coordination et opérations']
export const JOB_CONTRACTS = ['CDI', 'CDD', 'Stage', 'Freelance']

export const JOBS = [
  {
    ref: 'SA-2026-0101',
    domain: 'Accompagnement social',
    title: 'Assistant(e) social(e)',
    sector: 'Suivi des personnes accompagnées',
    city: 'lome',
    location: 'Lomé, Togo',
    contract: 'CDI',
    experience: '2 à 5 ans',
    deadline: '31 décembre 2026',
  },
  {
    ref: 'SA-2026-0102',
    domain: 'Aide à domicile',
    title: 'Aide à domicile polyvalent(e)',
    sector: 'Courses et services domestiques',
    city: 'lome',
    location: 'Lomé, Togo',
    contract: 'CDD',
    experience: '1 à 3 ans',
    deadline: '15 janvier 2027',
  },
  {
    ref: 'SA-2026-0103',
    domain: 'Coordination et opérations',
    title: 'Responsable opérationnel',
    sector: 'Coordination des équipes et des partenaires',
    city: 'lome',
    location: 'Lomé, Togo',
    contract: 'CDI',
    experience: '5 à 10 ans',
    deadline: null,
  },
]

/* ---------- Actualités ---------- */
export const ARTICLE_THEMES = ['Bien vivre seul', 'Santé & prévention', 'Conseils aux familles', 'Vie de la société', 'Partenariats']

export const ARTICLES = [
  {
    image: '/images/post-calin.jpg',
    category: 'Vie de la société',
    city: 'lome',
    date: '19 novembre 2026',
    title: 'Lomé : un premier bilan de notre phase pilote',
    text: 'Appels, visites, coordination médicale : ce que nous ont appris nos premiers mois aux côtés des personnes accompagnées.',
  },
  {
    image: '/images/post-sortir.jpg',
    category: 'Bien vivre seul',
    city: 'lome',
    date: '16 novembre 2026',
    title: 'Cinq gestes simples pour rompre l’isolement',
    text: 'Garder un rythme, appeler ses proches, sortir un peu chaque jour : des habitudes qui changent le quotidien.',
  },
  {
    image: '/images/post-tension.jpg',
    category: 'Santé & prévention',
    city: 'lome',
    date: '13 novembre 2026',
    title: 'Santé : pourquoi un suivi régulier change tout',
    text: 'Un appel ou une visite régulière permet de repérer tôt les signes qui doivent alerter.',
  },
  {
    image: '/images/post-famille.jpg',
    category: 'Conseils aux familles',
    city: 'lome',
    date: '10 novembre 2026',
    title: 'Un parent vit seul : comment en parler avec lui ?',
    text: 'Proposer de l’aide sans froisser : quelques conseils pour aborder le sujet avec respect.',
  },
  {
    image: '/images/post-assistance.jpg',
    category: 'Santé & prévention',
    city: 'lome',
    date: '7 novembre 2026',
    title: 'L’assistance téléphonique 24h/24, comment ça marche ?',
    text: 'Qui répond, à quel moment appeler et ce qui se passe ensuite : nous vous expliquons tout.',
  },
  {
    image: '/images/post-partenaires.jpg',
    category: 'Partenariats',
    city: 'lome',
    date: '4 novembre 2026',
    title: 'Mairies, centres de santé, ONG : agir ensemble',
    text: 'Les partenariats locaux permettent de repérer les personnes isolées et de mieux les accompagner.',
  },
  {
    image: '/images/post-marche.jpg',
    category: 'Bien vivre seul',
    city: 'lome',
    date: '1 novembre 2026',
    title: 'Courses et démarches : se faire aider sans perdre son autonomie',
    text: 'Marché, banque, pressing : déléguer certaines tâches pour garder son énergie pour l’essentiel.',
  },
  {
    image: '/images/post-moral.jpg',
    category: 'Santé & prévention',
    city: 'lome',
    date: '29 octobre 2026',
    title: 'Solitude et moral : quand faire appel à un psychologue ?',
    text: 'Tristesse qui dure, perte d’envie, repli sur soi : les signes qui méritent d’en parler.',
  },
  {
    image: '/images/post-telephone.jpg',
    category: 'Conseils aux familles',
    city: 'lome',
    date: '26 octobre 2026',
    title: 'Vivre loin de ses parents : garder le lien au quotidien',
    text: 'Appels réguliers, relais sur place, nouvelles partagées : des solutions pour rester proches malgré la distance.',
  },
  {
    image: '/images/home-soignante.jpg',
    category: 'Vie de la société',
    city: 'aneho',
    date: '22 octobre 2026',
    title: 'Aného et Kara : les prochaines étapes de notre développement',
    text: 'Après Lomé, nous préparons l’extension de nos services dans deux nouvelles villes.',
  },
  {
    image: '/images/carte-domestique.jpg',
    category: 'Bien vivre seul',
    city: 'kara',
    date: '18 octobre 2026',
    title: 'Un logement plus sûr en quelques aménagements',
    text: 'Éclairage, tapis, salle de bain : des gestes simples pour limiter les risques de chute.',
  },
  {
    image: '/images/carte-spirituel.jpg',
    category: 'Partenariats',
    city: 'kara',
    date: '14 octobre 2026',
    title: 'Accompagnement spirituel : une présence qui compte',
    text: 'Avec des responsables religieux partenaires, nous proposons un accompagnement respectueux des convictions de chacun.',
  },
]
// chaque article a une adresse : /actualites/<slug>
ARTICLES.forEach((a) => (a.slug = slugify(a.title)))


/* ---------- Documents ---------- */
export const DOC_CATEGORIES = [
  'Brochures et formules',
  'Conditions d’abonnement',
  'Formulaires',
  'Guides pratiques',
  'Partenariats',
]

// Fichier PDF provisoire : remplacer `file` par le vrai document de chaque ligne
const DEMO_FILE = '/docs/document-demonstration.pdf'

// city: null = valable dans toutes les villes ("Toutes villes")
export const DOCUMENTS = [
  { title: 'Brochure – Pack Sérénité', text: 'Appels réguliers, visites au choix et assistance téléphonique 24h/24.', category: 'Brochures et formules', city: null, size: '59,1 Ko' },
  { title: 'Brochure – Pack Confort', text: 'Le Pack Sérénité, avec visites mensuelles et coordination médicale.', category: 'Brochures et formules', city: null, size: '59,4 Ko' },
  { title: 'Brochure – Pack Premium', text: 'Notre formule la plus complète : capteurs connectés et suivi personnalisé.', category: 'Brochures et formules', city: null, size: '59,0 Ko' },
  { title: 'Conditions générales d’abonnement', text: 'Paiement, durée, changement de formule : tout ce qu’il faut savoir.', category: 'Conditions d’abonnement', city: null, size: '57,6 Ko' },
  { title: 'Grille tarifaire des services à la carte', text: 'Les tarifs des courses, de l’aide ménagère et des accompagnements.', category: 'Conditions d’abonnement', city: 'lome', size: '59,6 Ko' },
  { title: 'Fiche d’inscription d’un bénéficiaire', text: 'À remplir pour vous ou pour un proche avant la première visite.', category: 'Formulaires', city: null, size: '57,5 Ko' },
  { title: 'Formulaire de demande de service à la carte', text: 'Pour demander une course, une aide ménagère ou une visite ponctuelle.', category: 'Formulaires', city: null, size: '57,6 Ko' },
  { title: 'Guide « Bien vivre seul chez soi »', text: 'Conseils pratiques pour un quotidien plus sûr et moins isolé.', category: 'Guides pratiques', city: null, size: '57,5 Ko' },
  { title: 'Charte qualité et confidentialité', text: 'Nos engagements envers les bénéficiaires et leurs familles.', category: 'Guides pratiques', city: null, size: '60,0 Ko' },
  { title: 'Dossier de présentation pour les partenaires', text: 'Mairies, centres de santé, ONG : comment travailler ensemble.', category: 'Partenariats', city: null, size: '58,5 Ko' },
].map((d) => ({ file: DEMO_FILE, downloads: 0, ...d }))

/* Liens utiles (page Documents) — adresses à vérifier avant la mise en ligne */
export const USEFUL_LINKS = [
  {
    title: 'Santé',
    links: [
      { label: 'Ministère de la Santé', url: 'sante.gouv.tg' },
      { label: 'INAM – Institut national d’assurance maladie', url: 'inam.tg' },
    ],
  },
  {
    title: 'Protection sociale',
    links: [{ label: 'CNSS – Caisse nationale de sécurité sociale', url: 'cnss.tg' }],
  },
  {
    title: 'Démarches',
    links: [
      { label: 'Service public du Togo', url: 'service-public.gouv.tg' },
      { label: 'Portail officiel de la République togolaise', url: 'republiquetogolaise.com' },
    ],
  },
]

/* ---------- Page "Nos formules" ---------- */
export const AUDIENCES = [
  {
    title: 'Les personnes âgées',
    text: 'Vivre chez soi le plus longtemps possible, en sécurité, avec quelqu’un à appeler à toute heure.',
  },
  {
    title: 'Les personnes isolées',
    text: 'Malades, en convalescence ou simplement seules : une présence régulière pour ne plus rester sans nouvelles.',
  },
  {
    title: 'Les familles à distance',
    text: 'Vos parents vivent seuls au Togo ? Nous sommes vos yeux et vos mains sur place, et nous vous tenons informés.',
  },
]

/* ---------- Les 3 packs (plan d'affaires) — du plus simple au plus complet ---------- */
export const PACKS = [
  {
    id: 'serenite',
    name: 'Sérénité',
    tagline: 'L’essentiel pour garder le lien au quotidien.',
    includes: null,
    features: [
      'Appels réguliers : chaque semaine, mois ou trimestre',
      'Visites à domicile, au choix',
      'Assistance téléphonique 24h/24',
    ],
  },
  {
    id: 'confort',
    name: 'Confort',
    tagline: 'Un suivi plus présent, santé comprise.',
    includes: 'Tout le Pack Sérénité',
    features: ['Une visite à domicile chaque mois', 'Coordination médicale avec nos médecins et cliniques partenaires'],
  },
  {
    id: 'premium',
    name: 'Premium',
    badge: 'Le plus complet',
    tagline: 'Une sécurité maximale et un accompagnement sur mesure.',
    includes: 'Tout le Pack Confort',
    features: ['Capteurs connectés au domicile', 'Accompagnement personnalisé, adapté à chaque situation'],
    summary: ['Appels réguliers', 'Visites mensuelles', 'Assistance 24h/24', 'Coordination médicale', 'Capteurs connectés', 'Suivi personnalisé'],
  },
]

// Conditions d'abonnement (plan d'affaires : abonnements prépayés, réduction annuelle, forfaits modulables)
export const PACK_TERMS = [
  'Paiement au mois ou au trimestre',
  'Réduction pour un paiement annuel',
  'Forfaits adaptés aux revenus',
]
