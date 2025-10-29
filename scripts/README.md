# Scripts de seeding - Worka

## 📝 Description

Ce dossier contient les scripts pour peupler la base de données MongoDB avec des données de test réalistes.

## 🎯 Données créées

Le script `seed.ts` crée :

### 👥 **9 utilisateurs** :
- **3 Clients** :
  - Kokou Mensah (TechStart Togo, Lomé)
  - Afi Akodjenou (AfriMarket, Lomé)
  - Edem Koffi (EduTogo, Sokodé)

- **6 Freelancers** :
  - Amivi Dodji - Développeur Full Stack (React, Node.js)
  - Kossi Agbéko - Designer UI/UX (Figma, Adobe XD)
  - Yawa Attiogbé - Développeuse Mobile (React Native, Flutter)
  - Séna Komlan - Expert WordPress & SEO
  - Mawuli Ahianyo - Data Analyst & Python
  - Esinam Kpeglo - Graphiste & Motion Designer

### 📁 **8 Projets** variés :
1. Plateforme e-commerce pour produits locaux
2. Application mobile de covoiturage
3. Refonte site WordPress + SEO
4. Système de gestion scolaire
5. Design identité visuelle startup
6. Analyse données + Dashboard Power BI
7. Vidéos promotionnelles réseaux sociaux
8. API REST pour app de livraison

### 📝 **5 Propositions** :
- Propositions réalistes avec lettres de motivation
- Budgets variés (200k - 1.5M FCFA)
- Délais estimés

## 🚀 Utilisation

### 1. Vérifier la configuration

Assurez-vous que votre fichier `.env.local` contient :

```bash
MONGODB_URI=mongodb+srv://worka:Worka2025@cluster0.es5mnqg.mongodb.net/worka
```

### 2. Lancer le seeding

```bash
npm run seed
```

### 3. Résultat attendu

```
🔌 Connexion à MongoDB...
✅ Connecté à MongoDB
🗑️  Nettoyage des collections...
✅ Collections nettoyées

👥 Création des utilisateurs...
  ✓ Kokou Mensah (client)
  ✓ Afi Akodjenou (client)
  ✓ Edem Koffi (client)
  ✓ Amivi Dodji (freelancer)
  ✓ Kossi Agbéko (freelancer)
  ✓ Yawa Attiogbé (freelancer)
  ...

📁 Création des projets...
  ✓ Développement d'une plateforme e-commerce...
  ✓ Application mobile de covoiturage...
  ...

📝 Création des propositions...
  ✓ Proposition de Amivi Dodji...
  ...

📊 Statistiques :
  👥 Utilisateurs : 9 (3 clients, 6 freelancers)
  📁 Projets : 8
  📝 Propositions : 5

✅ Seeding terminé avec succès !

🔐 Informations de connexion :
  Email: kokou.mensah@gmail.com (Client)
  Email: amivi.dodji@gmail.com (Freelancer)
  Mot de passe: password123 (pour tous les comptes)

🔌 Déconnecté de MongoDB
```

## 🔐 Comptes de test

Tous les comptes utilisent le même mot de passe : **`password123`**

### Comptes Clients :
- `kokou.mensah@gmail.com`
- `afi.akodjenou@yahoo.fr`
- `edem.koffi@outlook.com`

### Comptes Freelancers :
- `amivi.dodji@gmail.com`
- `kossi.agbeko@gmail.com`
- `yawa.attiogbe@outlook.com`
- `sena.komlan@gmail.com`
- `mawuli.ahianyo@yahoo.fr`
- `esinam.kpeglo@gmail.com`

## ⚠️ Avertissement

**Ce script supprime toutes les données existantes** dans les collections suivantes :
- `users`
- `projects`
- `proposals`

Utilisez-le uniquement en **développement**, jamais en production !

## 🔄 Réexécution

Vous pouvez relancer `npm run seed` autant de fois que nécessaire. Les données seront nettoyées et recréées à chaque fois.

## 🛠️ Personnalisation

Pour ajouter vos propres données de test, modifiez les tableaux dans `seed.ts` :
- `USERS_DATA` - Utilisateurs
- `PROJECTS_DATA` - Projets
- `proposalsToCreate` - Propositions

## 📚 Données contextualisées

Les données sont adaptées au contexte togolais :
- Noms togolais authentiques (Kokou, Afi, Amivi, etc.)
- Villes du Togo (Lomé, Sokodé, Kara, Atakpamé, etc.)
- Numéros de téléphone format togolais (+228)
- Budgets en Francs CFA (FCFA/XOF)
- Projets adaptés au marché local

Profitez de ces données pour tester toutes les fonctionnalités de Worka ! 🇹🇬
