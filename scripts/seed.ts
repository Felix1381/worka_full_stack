import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Charger les variables d'environnement
dotenv.config({ path: resolve(__dirname, '../.env.local') });

// Import des modèles
import User from '../src/models/User';
import Project from '../src/models/Project';
import Proposal from '../src/models/Proposal';

// Données de seed
const USERS_DATA = [
  // Clients
  {
    name: 'Kokou Mensah',
    email: 'kokou.mensah@gmail.com',
    password: 'password123',
    role: 'client',
    company: 'TechStart Togo',
    location: 'Lomé, Togo',
    phone: '+228 90 12 34 56',
    bio: 'Entrepreneur passionné par la transformation digitale en Afrique de l\'Ouest.',
  },
  {
    name: 'Afi Akodjenou',
    email: 'afi.akodjenou@yahoo.fr',
    password: 'password123',
    role: 'client',
    company: 'AfriMarket',
    location: 'Lomé, Togo',
    phone: '+228 91 23 45 67',
    bio: 'Directrice d\'une plateforme e-commerce pour produits locaux togolais.',
  },
  {
    name: 'Edem Koffi',
    email: 'edem.koffi@outlook.com',
    password: 'password123',
    role: 'client',
    company: 'EduTogo',
    location: 'Sokodé, Togo',
    phone: '+228 92 34 56 78',
    bio: 'Fondateur d\'une startup EdTech pour l\'éducation au Togo.',
  },
  
  // Freelancers
  {
    name: 'Amivi Dodji',
    email: 'amivi.dodji@gmail.com',
    password: 'password123',
    role: 'freelancer',
    location: 'Lomé, Togo',
    phone: '+228 93 45 67 89',
    bio: 'Développeur Full Stack avec 5 ans d\'expérience. Spécialisé en React, Node.js et MongoDB.',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'TypeScript', 'Next.js'],
    hourlyRate: 15000,
    portfolio: [
      { title: 'E-commerce Afrique', url: 'https://amivi-portfolio.com/ecommerce', description: 'Plateforme e-commerce complète' },
      { title: 'App Mobile Banking', url: 'https://amivi-portfolio.com/banking', description: 'Application bancaire mobile' },
    ],
  },
  {
    name: 'Kossi Agbéko',
    email: 'kossi.agbeko@gmail.com',
    password: 'password123',
    role: 'freelancer',
    location: 'Kara, Togo',
    phone: '+228 94 56 78 90',
    bio: 'Designer UI/UX passionné. Je crée des interfaces modernes et intuitives pour applications web et mobile.',
    skills: ['Figma', 'Adobe XD', 'UI/UX Design', 'Photoshop', 'Illustrator'],
    hourlyRate: 12000,
    portfolio: [
      { title: 'App Transport', url: 'https://behance.net/kossiagbeko/transport', description: 'Design complet app de transport' },
      { title: 'Site E-learning', url: 'https://behance.net/kossiagbeko/elearning', description: 'UI/UX plateforme éducative' },
    ],
  },
  {
    name: 'Yawa Attiogbé',
    email: 'yawa.attiogbe@outlook.com',
    password: 'password123',
    role: 'freelancer',
    location: 'Lomé, Togo',
    phone: '+228 95 67 89 01',
    bio: 'Développeuse Mobile spécialisée en React Native et Flutter. Applications iOS et Android.',
    skills: ['React Native', 'Flutter', 'Dart', 'Firebase', 'Mobile Development'],
    hourlyRate: 18000,
    portfolio: [
      { title: 'App Marketplace', url: 'https://yawa-dev.com/marketplace', description: 'Application marketplace Bénin' },
      { title: 'App Food Delivery', url: 'https://yawa-dev.com/food', description: 'Livraison de repas Abidjan' },
    ],
  },
  {
    name: 'Séna Komlan',
    email: 'sena.komlan@gmail.com',
    password: 'password123',
    role: 'freelancer',
    location: 'Atakpamé, Togo',
    phone: '+228 96 78 90 12',
    bio: 'Expert WordPress et SEO. J\'aide les entreprises à améliorer leur visibilité en ligne.',
    skills: ['WordPress', 'SEO', 'PHP', 'MySQL', 'Google Analytics'],
    hourlyRate: 10000,
  },
  {
    name: 'Mawuli Ahianyo',
    email: 'mawuli.ahianyo@yahoo.fr',
    password: 'password123',
    role: 'freelancer',
    location: 'Lomé, Togo',
    phone: '+228 97 89 01 23',
    bio: 'Data Analyst et développeur Python. Spécialisé en Machine Learning et visualisation de données.',
    skills: ['Python', 'Data Analysis', 'Machine Learning', 'Pandas', 'TensorFlow'],
    hourlyRate: 20000,
  },
  {
    name: 'Esinam Kpeglo',
    email: 'esinam.kpeglo@gmail.com',
    password: 'password123',
    role: 'freelancer',
    location: 'Tsévié, Togo',
    phone: '+228 98 90 12 34',
    bio: 'Graphiste et motion designer. Création de contenus visuels percutants pour réseaux sociaux.',
    skills: ['Graphic Design', 'Motion Design', 'After Effects', 'Premiere Pro', 'Branding'],
    hourlyRate: 8000,
  },
];

const PROJECTS_DATA = [
  {
    title: 'Développement d\'une plateforme e-commerce pour produits locaux',
    description: `Nous recherchons un développeur Full Stack pour créer une plateforme e-commerce moderne permettant aux artisans togolais de vendre leurs produits en ligne.

Fonctionnalités attendues :
- Catalogue de produits avec recherche et filtres
- Panier d'achat et gestion des commandes
- Paiement mobile (Tmoney, Flooz)
- Tableau de bord vendeur
- Interface responsive (mobile-first)
- Système de notation et avis clients

Technologies souhaitées : React/Next.js, Node.js, MongoDB
Le design UI/UX sera fourni.`,
    category: 'Développement Web',
    skills: ['React', 'Node.js', 'MongoDB', 'Payment Integration', 'Next.js'],
    budget: { min: 800000, max: 1500000 },
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 jours
    status: 'open',
  },
  {
    title: 'Application mobile de covoiturage pour Lomé',
    description: `Développement d'une application mobile iOS et Android de covoiturage spécifiquement pour la ville de Lomé.

Caractéristiques :
- Inscription et profil utilisateur
- Géolocalisation en temps réel
- Système de matching conducteur/passager
- Chat intégré
- Paiement in-app (Mobile Money)
- Système de notation
- Notifications push

La solution doit être développée avec React Native ou Flutter pour un déploiement cross-platform.`,
    category: 'Développement Mobile',
    skills: ['React Native', 'Flutter', 'Mobile Development', 'Firebase', 'Geolocation'],
    budget: { min: 1200000, max: 2000000 },
    deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'Refonte complète du site web et optimisation SEO',
    description: `Notre entreprise EduTogo a besoin d'une refonte complète de notre site web WordPress existant.

Missions :
- Nouveau design moderne et professionnel
- Migration vers un thème optimisé
- Amélioration de la vitesse de chargement
- Optimisation SEO (on-page et technique)
- Intégration blog
- Formulaires de contact
- Responsive design
- Formation à la gestion du contenu

Durée estimée : 3-4 semaines`,
    category: 'Web Design',
    skills: ['WordPress', 'SEO', 'Web Design', 'PHP', 'UI/UX Design'],
    budget: { min: 300000, max: 500000 },
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'Système de gestion scolaire (School Management System)',
    description: `Développement d'un système complet de gestion scolaire pour établissements privés au Togo.

Modules requis :
- Gestion des élèves (inscriptions, dossiers)
- Gestion du personnel
- Bulletins et notes
- Calendrier académique
- Gestion des frais de scolarité
- Communication parents-école
- Rapports et statistiques
- Application mobile pour parents

Technologies : Laravel/Django pour le backend, React pour le frontend.`,
    category: 'Développement Web',
    skills: ['Laravel', 'React', 'MySQL', 'API Development', 'Full Stack'],
    budget: { min: 2000000, max: 3500000 },
    deadline: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'Design d\'une identité visuelle complète pour startup',
    description: `Nous lançons une nouvelle fintech au Togo et avons besoin d'une identité visuelle forte et moderne.

Livrables :
- Logo (versions principales et déclinaisons)
- Charte graphique complète
- Palette de couleurs
- Typographies
- Templates réseaux sociaux
- Templates documents (cartes de visite, en-têtes)
- Guide d'utilisation de la marque

Le design doit refléter l'innovation, la confiance et l'africanité.`,
    category: 'Design Graphique',
    skills: ['Graphic Design', 'Branding', 'Logo Design', 'Illustrator', 'Photoshop'],
    budget: { min: 150000, max: 300000 },
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'Analyse de données et tableau de bord Power BI',
    description: `Nous avons besoin d'un expert en data analysis pour analyser nos données de vente et créer des dashboards interactifs.

Tâches :
- Nettoyage et préparation des données (Excel/CSV)
- Analyse exploratoire
- Création de visualisations Power BI
- Tableaux de bord interactifs pour dirigeants
- Formation à l'utilisation des dashboards
- Documentation

Les données portent sur 3 ans de transactions commerciales.`,
    category: 'Data & Analytics',
    skills: ['Data Analysis', 'Power BI', 'Excel', 'SQL', 'Data Visualization'],
    budget: { min: 200000, max: 400000 },
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'Vidéos promotionnelles et motion design pour réseaux sociaux',
    description: `Création de contenus vidéo pour notre campagne marketing sur les réseaux sociaux.

Besoin :
- 10 vidéos courtes (15-30 secondes) pour Instagram/TikTok
- 5 vidéos moyennes (1-2 minutes) pour Facebook/YouTube
- Motion graphics et animations
- Sous-titrage en français
- Templates réutilisables
- Musiques libres de droits

Style : Moderne, dynamique, coloré. Public cible : jeunes togolais 18-35 ans.`,
    category: 'Vidéo & Animation',
    skills: ['Motion Design', 'After Effects', 'Premiere Pro', 'Video Editing', 'Animation'],
    budget: { min: 250000, max: 500000 },
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
  {
    title: 'API REST pour application de livraison à domicile',
    description: `Développement d'une API REST robuste et sécurisée pour une application de livraison de repas à Lomé.

Fonctionnalités :
- Authentification JWT
- Gestion restaurants et menus
- Gestion des commandes en temps réel
- Tracking des livreurs (géolocalisation)
- Paiements mobile money
- Notifications
- Admin dashboard
- Documentation API (Swagger)

Stack technique : Node.js/Express ou Django, PostgreSQL, Redis pour le cache.`,
    category: 'Développement Backend',
    skills: ['Node.js', 'API Development', 'PostgreSQL', 'Redis', 'JWT'],
    budget: { min: 600000, max: 1000000 },
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    status: 'open',
  },
];

async function seed() {
  try {
    // Connexion à MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/worka';
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Nettoyer les collections existantes
    console.log('🗑️  Nettoyage des collections...');
    await User.deleteMany({});
    await Project.deleteMany({});
    await Proposal.deleteMany({});
    console.log('✅ Collections nettoyées');

    // Créer les utilisateurs
    console.log('👥 Création des utilisateurs...');
    const users = [];
    
    for (const userData of USERS_DATA) {
      // Ne pas hasher ici, le modèle User le fait automatiquement avec le hook pre('save')
      const user = await User.create(userData);
      users.push(user);
      console.log(`  ✓ ${user.name} (${user.role})`);
    }

    const clients = users.filter(u => u.role === 'client');
    const freelancers = users.filter(u => u.role === 'freelancer');

    // Créer les projets
    console.log('\n📁 Création des projets...');
    const projects = [];
    
    for (let i = 0; i < PROJECTS_DATA.length; i++) {
      const projectData = PROJECTS_DATA[i];
      const client = clients[i % clients.length]; // Distribuer les projets entre les clients
      
      const project = await Project.create({
        ...projectData,
        client: client._id,
      });
      
      projects.push(project);
      console.log(`  ✓ ${project.title.substring(0, 50)}...`);
    }

    // Créer quelques propositions
    console.log('\n📝 Création des propositions...');
    const proposalsToCreate = [
      {
        project: projects[0]._id,
        freelancer: freelancers[0]._id,
        coverLetter: `Bonjour,

Je suis très intéressé par votre projet de plateforme e-commerce. Avec 5 ans d'expérience en développement Full Stack, j'ai déjà réalisé plusieurs projets similaires pour des clients togolais.

Mon approche :
- Architecture moderne avec Next.js et MongoDB
- Intégration native Tmoney/Flooz via leurs APIs
- Design responsive mobile-first
- Tests automatisés et déploiement continu

Je peux livrer ce projet en 6 semaines. Mon portfolio inclut des exemples de plateformes e-commerce que j'ai développées.

Disponible pour discuter des détails.

Cordialement,
Amivi`,
        proposedPrice: 1200000,
        deliveryTime: 42, // jours
        status: 'pending',
      },
      {
        project: projects[0]._id,
        freelancer: freelancers[2]._id,
        coverLetter: `Bonjour Afi,

Votre projet de plateforme e-commerce est exactement le type de challenge que j'adore relever !

En tant que développeuse mobile spécialisée en React Native, je propose une solution plus complète :
- Application web (Next.js)
- Application mobile Android/iOS (React Native)
- Backend unifié Node.js
- Paiements mobiles intégrés

J'ai développé l'application mobile pour deux marketplaces au Bénin et en Côte d'Ivoire.

Budget proposé compétitif pour les deux plateformes.

Yawa`,
        proposedPrice: 1400000,
        deliveryTime: 50,
        status: 'pending',
      },
      {
        project: projects[1]._id,
        freelancer: freelancers[2]._id,
        coverLetter: `Bonjour,

Application de covoiturage - c'est mon domaine de prédilection !

J'ai développé une app similaire pour Cotonou l'année dernière. Les défis principaux :
- Géolocalisation précise même avec connexion instable
- Optimisation batterie
- UX intuitive pour tous niveaux d'utilisateurs

Je propose Flutter pour :
- Performance native
- Code unique iOS/Android
- Maintenance facilitée

Délai : 3 mois avec bêta-test après 2 mois.

Cordialement,
Yawa Attiogbé`,
        proposedPrice: 1500000,
        deliveryTime: 90,
        status: 'pending',
      },
      {
        project: projects[2]._id,
        freelancer: freelancers[3]._id,
        coverLetter: `Bonjour Edem,

Votre projet de refonte WordPress est pile dans mes compétences !

Ce que je propose :
- Audit complet du site actuel
- Nouveau design moderne (avec maquettes Figma)
- Migration vers Elementor Pro
- Optimisation vitesse (Google PageSpeed > 90)
- SEO technique et on-page
- Formation vidéo personnalisée

J'ai optimisé 15+ sites WordPress cette année avec d'excellents résultats SEO.

Délai : 3 semaines
Budget : 350 000 FCFA

Séna Komlan`,
        proposedPrice: 350000,
        deliveryTime: 21,
        status: 'pending',
      },
      {
        project: projects[4]._id,
        freelancer: freelancers[5]._id,
        coverLetter: `Bonjour,

Projet d'identité visuelle - passionnant !

Mon processus créatif :
1. Brief et recherche (secteur fintech + culture togolaise)
2. 3 concepts initiaux
3. Raffinements
4. Charte graphique complète
5. Tous fichiers sources

Mon style : moderne, minimaliste, avec touch africaine subtile.

Portfolio : behance.net/esinamkpeglo (voir projet "Ecobank Rebranding")

Budget : 200 000 FCFA
Délai : 2-3 semaines

Esinam`,
        proposedPrice: 200000,
        deliveryTime: 18,
        status: 'pending',
      },
    ];

    for (const proposalData of proposalsToCreate) {
      const proposal = await Proposal.create(proposalData);
      console.log(`  ✓ Proposition de ${freelancers.find(f => f._id.equals(proposal.freelancer))?.name} pour "${projects.find(p => p._id.equals(proposal.project))?.title.substring(0, 40)}..."`);
    }

    // Statistiques finales
    console.log('\n📊 Statistiques :');
    console.log(`  👥 Utilisateurs : ${users.length} (${clients.length} clients, ${freelancers.length} freelancers)`);
    console.log(`  📁 Projets : ${projects.length}`);
    console.log(`  📝 Propositions : ${proposalsToCreate.length}`);
    
    console.log('\n✅ Seeding terminé avec succès !');
    console.log('\n🔐 Informations de connexion :');
    console.log('  Email: kokou.mensah@gmail.com (Client)');
    console.log('  Email: amivi.dodji@gmail.com (Freelancer)');
    console.log('  Mot de passe: password123 (pour tous les comptes)\n');

  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
    process.exit(0);
  }
}

// Exécuter le seeding
seed();
