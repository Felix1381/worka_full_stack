# Guide d'installation - Worka

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** version 18.17 ou supérieure
- **MongoDB** (local ou compte MongoDB Atlas)
- **npm** ou **yarn**

## Étapes d'installation

### 1. Installation des dépendances

```bash
npm install
```

Cette commande va installer toutes les dépendances listées dans `package.json`.

### 2. Configuration de l'environnement

Le fichier `.env.local` a déjà été créé à partir de `.env.example`. 

**Important** : Vous devez modifier les valeurs suivantes dans `.env.local` :

```bash
# MongoDB
MONGODB_URI=mongodb://localhost:27017/worka
# OU pour MongoDB Atlas:
# MONGODB_URI=mongodb+srv://votre-utilisateur:votre-mot-de-passe@cluster.mongodb.net/worka

# NextAuth.js - CHANGEZ cette valeur en production !
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

Pour générer un secret sécurisé pour `NEXTAUTH_SECRET`, vous pouvez utiliser :

```bash
openssl rand -base64 32
```

### 3. Démarrage de MongoDB (si en local)

Si vous utilisez MongoDB en local :

```bash
# Sur Ubuntu/Debian
sudo systemctl start mongodb

# Sur macOS avec Homebrew
brew services start mongodb-community

# Ou directement
mongod
```

### 4. Lancement de l'application en développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## Vérification de l'installation

1. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur
2. Vous devriez voir la landing page de Worka
3. Testez l'inscription : cliquez sur "Inscription" et créez un compte
4. Connectez-vous avec vos identifiants

## Structure des pages

- `/` - Landing page
- `/login` - Connexion
- `/register` - Inscription
- `/projects` - Liste des projets
- `/projects/[id]` - Détail d'un projet
- `/dashboard` - Dashboard (nécessite authentification)
- `/dashboard/projects/new` - Créer un projet (clients seulement)
- `/freelancers` - Annuaire freelancers (bientôt disponible)

## Scripts disponibles

```bash
# Développement
npm run dev

# Build pour production
npm run build

# Lancer en production
npm start

# Vérification du code
npm run lint

# Vérification des types TypeScript
npm run type-check
```

## Résolution de problèmes

### Erreur de connexion MongoDB

Si vous obtenez une erreur de connexion :

1. Vérifiez que MongoDB est démarré
2. Vérifiez l'URL dans `.env.local`
3. Pour MongoDB Atlas, vérifiez que votre IP est autorisée

### Erreur NextAuth

Si vous avez des erreurs d'authentification :

1. Vérifiez que `NEXTAUTH_SECRET` est défini dans `.env.local`
2. Vérifiez que `NEXTAUTH_URL` correspond à votre URL locale

### Port déjà utilisé

Si le port 3000 est déjà utilisé :

```bash
# Utiliser un autre port
PORT=3001 npm run dev
```

## Prochaines étapes

Une fois l'application lancée :

1. **Créez deux comptes de test** :
   - Un compte Client pour publier des projets
   - Un compte Freelancer pour soumettre des propositions

2. **Testez le flux complet** :
   - En tant que Client : publiez un projet
   - En tant que Freelancer : parcourez et consultez les projets

3. **Personnalisez** :
   - Modifiez les couleurs dans `tailwind.config.ts`
   - Ajoutez votre logo dans `/public`
   - Adaptez les catégories dans `src/types/index.ts`

## Support

Pour toute question ou problème, consultez :
- Le README.md du projet
- La documentation Next.js : https://nextjs.org/docs
- La documentation NextAuth.js : https://next-auth.js.org

Bon développement ! 🚀
