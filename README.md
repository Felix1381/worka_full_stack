# Worka - Plateforme de Freelancing Togolaise

Worka est une plateforme moderne de freelancing conçue spécifiquement pour le marché togolais, connectant clients et freelancers de manière simple et efficace.

## 🚀 Technologies

- **Framework:** Next.js 14+ (App Router)
- **Base de données:** MongoDB avec Mongoose
- **Authentification:** NextAuth.js v5
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/ui
- **Validation:** Zod
- **Gestion d'état:** Zustand
- **Upload fichiers:** Uploadthing

## 📋 Prérequis

- Node.js 18.17 ou supérieur
- MongoDB (local ou Atlas)
- npm ou yarn

## 🛠️ Installation

1. Cloner le repository:
```bash
git clone <repository-url>
cd worka_full_stack
```

2. Installer les dépendances:
```bash
npm install
```

3. Configurer les variables d'environnement:
```bash
cp .env.example .env.local
```

Puis éditer `.env.local` avec vos propres valeurs.

4. Lancer le serveur de développement:
```bash
npm run dev
```

5. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

```
worka_full_stack/
├── src/
│   ├── app/                  # Pages et routes (App Router)
│   │   ├── (auth)/          # Routes d'authentification
│   │   ├── (dashboard)/     # Dashboards clients & freelancers
│   │   ├── api/             # API Routes
│   │   ├── projects/        # Pages projets publiques
│   │   └── freelancers/     # Pages freelancers publiques
│   ├── components/          # Composants React
│   │   ├── ui/             # Composants Shadcn
│   │   ├── auth/           # Composants auth
│   │   ├── projects/       # Composants projets
│   │   └── shared/         # Composants partagés
│   ├── lib/                # Utilitaires et configurations
│   ├── models/             # Modèles Mongoose
│   └── types/              # Types TypeScript
└── public/                 # Assets statiques
```

## 🎯 Fonctionnalités MVP

### Pour les Clients
- ✅ Créer et publier des projets
- ✅ Recevoir et évaluer des propositions
- ✅ Accepter des freelancers
- ✅ Gérer les projets en cours

### Pour les Freelancers
- ✅ Parcourir les projets disponibles
- ✅ Filtrer par catégorie et compétences
- ✅ Soumettre des propositions
- ✅ Gérer son profil et portfolio

### Général
- ✅ Système d'authentification complet
- ✅ Profils utilisateurs différenciés
- ✅ Interface responsive et moderne
- ✅ Design inspiré des couleurs togolaises

## 💰 Devise

Tous les montants sont en **Franc CFA (XOF)**.

## 🌍 Langue

Interface principale en **Français** avec préparation pour l'internationalisation.

## 📝 Scripts Disponibles

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Builder l'application pour la production
- `npm start` - Lancer l'application en production
- `npm run lint` - Vérifier le code avec ESLint
- `npm run type-check` - Vérifier les types TypeScript

## 🔐 Sécurité

- Mots de passe hashés avec bcrypt
- Protection CSRF intégrée
- Validation des inputs avec Zod
- Routes protégées par NextAuth.js

## 📄 License

Ce projet est sous licence MIT.

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📧 Contact

Pour toute question, contactez l'équipe Worka.
