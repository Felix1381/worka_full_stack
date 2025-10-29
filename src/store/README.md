# Architecture Redux - Worka

## 📁 Structure

```
src/store/
├── index.ts              # Configuration du store et persistance
├── hooks.ts             # Hooks typés (useAppDispatch, useAppSelector)
├── slices/
│   ├── authSlice.ts     # Gestion authentification et utilisateur
│   ├── projectsSlice.ts # Gestion des projets et filtres
│   ├── proposalsSlice.ts # Gestion des propositions
│   └── uiSlice.ts       # États UI (thème, modales, notifications)
```

## 🎯 Slices disponibles

### 1. authSlice
Gère l'authentification et les informations utilisateur.

**État:**
```typescript
{
  user: IUser | null,
  isAuthenticated: boolean,
  isLoading: boolean
}
```

**Actions:**
- `setUser(user)` - Définir l'utilisateur connecté
- `updateUser(partialUser)` - Mettre à jour les infos utilisateur
- `logout()` - Déconnexion
- `setLoading(boolean)` - État de chargement

**Exemple d'utilisation:**
```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUser, logout } from '@/store/slices/authSlice';

function MyComponent() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  const handleLogin = (userData) => {
    dispatch(setUser(userData));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div>
      {isAuthenticated ? (
        <p>Bonjour {user?.name}</p>
      ) : (
        <p>Non connecté</p>
      )}
    </div>
  );
}
```

### 2. projectsSlice
Gère les projets, filtres et pagination.

**État:**
```typescript
{
  projects: IProject[],
  currentProject: IProject | null,
  filters: {
    category: string,
    skill: string,
    search: string,
    status: string
  },
  pagination: {
    page: number,
    limit: number,
    total: number,
    pages: number
  },
  isLoading: boolean,
  error: string | null
}
```

**Actions:**
- `setProjects(projects)` - Définir la liste des projets
- `setCurrentProject(project)` - Projet actuellement consulté
- `addProject(project)` - Ajouter un nouveau projet
- `updateProject(project)` - Mettre à jour un projet
- `deleteProject(id)` - Supprimer un projet
- `setFilters(filters)` - Appliquer des filtres
- `resetFilters()` - Réinitialiser les filtres
- `setPagination(pagination)` - Mettre à jour la pagination
- `setLoading(boolean)` - État de chargement
- `setError(error)` - Définir une erreur

**Exemple d'utilisation:**
```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setProjects, setFilters } from '@/store/slices/projectsSlice';

function ProjectsList() {
  const dispatch = useAppDispatch();
  const { projects, filters, isLoading } = useAppSelector(state => state.projects);

  useEffect(() => {
    // Charger les projets depuis l'API
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => dispatch(setProjects(data.projects)));
  }, [filters]); // Recharger quand les filtres changent

  const handleFilterChange = (category: string) => {
    dispatch(setFilters({ category }));
  };

  return (
    <div>
      {isLoading ? <Loader /> : (
        projects.map(project => <ProjectCard key={project._id} project={project} />)
      )}
    </div>
  );
}
```

### 3. proposalsSlice
Gère les propositions (pour freelancers et clients).

**État:**
```typescript
{
  proposals: IProposal[],
  myProposals: IProposal[],       // Propositions du freelancer
  receivedProposals: IProposal[], // Propositions reçues par le client
  currentProposal: IProposal | null,
  isLoading: boolean,
  error: string | null
}
```

**Actions:**
- `setProposals(proposals)` - Toutes les propositions
- `setMyProposals(proposals)` - Mes propositions (freelancer)
- `setReceivedProposals(proposals)` - Propositions reçues (client)
- `addProposal(proposal)` - Ajouter une nouvelle proposition
- `updateProposal(proposal)` - Mettre à jour (accepter/refuser)
- `deleteProposal(id)` - Supprimer une proposition

### 4. uiSlice
Gère les états d'interface (thème, notifications, modales).

**État:**
```typescript
{
  theme: 'light' | 'dark' | 'system',
  sidebarOpen: boolean,
  notifications: Notification[],
  modals: Modal[],
  isGlobalLoading: boolean,
  loadingMessage: string | null
}
```

**Actions:**
- `setTheme(theme)` - Changer le thème
- `toggleSidebar()` - Basculer la sidebar
- `addNotification(notification)` - Ajouter une notification
- `removeNotification(id)` - Supprimer une notification
- `openModal(modal)` - Ouvrir une modale
- `closeModal(id)` - Fermer une modale
- `setGlobalLoading({ isLoading, message })` - Loading global

**Exemple d'utilisation:**
```tsx
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addNotification, setTheme } from '@/store/slices/uiSlice';

function Settings() {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector(state => state.ui);

  const showSuccessNotification = () => {
    dispatch(addNotification({
      type: 'success',
      message: 'Paramètres sauvegardés !',
      duration: 3000
    }));
  };

  const changeTheme = (newTheme: 'light' | 'dark') => {
    dispatch(setTheme(newTheme));
  };

  return (
    <div>
      <button onClick={() => changeTheme('dark')}>Mode sombre</button>
      <button onClick={showSuccessNotification}>Sauvegarder</button>
    </div>
  );
}
```

## 🔐 Persistance

Le store utilise **Redux Persist** pour sauvegarder certains états dans le localStorage:
- ✅ `auth` - Session utilisateur persistée
- ✅ `ui` - Préférences d'interface (thème, etc.)
- ❌ `projects` - Non persisté (toujours frais depuis l'API)
- ❌ `proposals` - Non persisté

## 📝 Bonnes pratiques

### 1. Toujours utiliser les hooks typés
```tsx
// ✅ BON
import { useAppDispatch, useAppSelector } from '@/store/hooks';

// ❌ MAUVAIS
import { useDispatch, useSelector } from 'react-redux';
```

### 2. Sélecteurs mémorisés pour performance
```tsx
import { createSelector } from '@reduxjs/toolkit';

// Créer un sélecteur mémorisé
const selectOpenProjects = createSelector(
  (state: RootState) => state.projects.projects,
  (projects) => projects.filter(p => p.status === 'open')
);

// Utilisation
const openProjects = useAppSelector(selectOpenProjects);
```

### 3. Actions asynchrones avec thunks
```tsx
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProjects = createAsyncThunk(
  'projects/fetch',
  async (filters: any) => {
    const response = await fetch('/api/projects');
    return response.json();
  }
);

// Dans le slice
extraReducers: (builder) => {
  builder
    .addCase(fetchProjects.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(fetchProjects.fulfilled, (state, action) => {
      state.projects = action.payload;
      state.isLoading = false;
    });
}
```

### 4. Normalisation des données pour grandes listes
```tsx
import { createEntityAdapter } from '@reduxjs/toolkit';

const projectsAdapter = createEntityAdapter<IProject>({
  selectId: (project) => project._id,
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});
```

## 🎨 Exemple complet: Page de projets avec Redux

```tsx
'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setProjects, setFilters, setLoading } from '@/store/slices/projectsSlice';
import { addNotification } from '@/store/slices/uiSlice';

export default function ProjectsPage() {
  const dispatch = useAppDispatch();
  const { projects, filters, isLoading } = useAppSelector(state => state.projects);
  const { user } = useAppSelector(state => state.auth);

  useEffect(() => {
    loadProjects();
  }, [filters]);

  const loadProjects = async () => {
    dispatch(setLoading(true));
    try {
      const params = new URLSearchParams(filters);
      const res = await fetch(`/api/projects?${params}`);
      const data = await res.json();
      dispatch(setProjects(data.projects));
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        message: 'Erreur lors du chargement des projets'
      }));
    }
  };

  const handleFilterChange = (category: string) => {
    dispatch(setFilters({ category }));
  };

  return (
    <div>
      <h1>Projets</h1>
      {/* ... */}
    </div>
  );
}
```

## 🐛 Debugging avec Redux DevTools

Redux DevTools est automatiquement activé en développement. Vous pouvez:
- 📊 Voir l'état complet du store
- ⏱️ Voyager dans le temps (time-travel debugging)
- 🔍 Inspecter chaque action dispatchée
- 📝 Exporter/importer l'état pour reproduire des bugs

Extension Chrome/Firefox: [Redux DevTools](https://github.com/reduxjs/redux-devtools)

## 📚 Ressources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Redux Persist](https://github.com/rt2zz/redux-persist)
- [Redux Best Practices](https://redux.js.org/style-guide/)
