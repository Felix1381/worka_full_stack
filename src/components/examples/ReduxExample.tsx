/**
 * Exemple d'utilisation de Redux dans un composant
 * Ce fichier est à titre d'exemple - vous pouvez le supprimer
 */

'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilters, resetFilters } from '@/store/slices/projectsSlice';
import { addNotification } from '@/store/slices/uiSlice';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function ReduxExample() {
  const dispatch = useAppDispatch();
  
  // Lire l'état depuis Redux
  const { projects, filters, isLoading } = useAppSelector(state => state.projects);
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const { theme, notifications } = useAppSelector(state => state.ui);

  // Dispatcher des actions
  const handleFilterByCategory = (category: string) => {
    dispatch(setFilters({ category }));
    
    // Afficher une notification
    dispatch(addNotification({
      type: 'info',
      message: `Filtrage par catégorie: ${category}`,
      duration: 2000
    }));
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
    
    dispatch(addNotification({
      type: 'success',
      message: 'Filtres réinitialisés',
      duration: 2000
    }));
  };

  return (
    <div className="p-4 space-y-4 border rounded-lg">
      <h2 className="text-xl font-bold">Exemple Redux</h2>
      
      {/* Afficher l'état auth */}
      <div>
        <h3 className="font-semibold">Authentification:</h3>
        <p>Connecté: {isAuthenticated ? '✅ Oui' : '❌ Non'}</p>
        {user && <p>Utilisateur: {user.name} ({user.role})</p>}
      </div>

      {/* Afficher les filtres actuels */}
      <div>
        <h3 className="font-semibold">Filtres actuels:</h3>
        <div className="flex gap-2 mt-2">
          <Badge>Catégorie: {filters.category || 'Toutes'}</Badge>
          <Badge>Compétence: {filters.skill || 'Toutes'}</Badge>
          {filters.search && <Badge>Recherche: {filters.search}</Badge>}
        </div>
      </div>

      {/* Actions */}
      <div className="space-x-2">
        <Button onClick={() => handleFilterByCategory('Développement Web')}>
          Filtrer Dev Web
        </Button>
        <Button onClick={() => handleFilterByCategory('Design Graphique')}>
          Filtrer Design
        </Button>
        <Button variant="outline" onClick={handleResetFilters}>
          Réinitialiser
        </Button>
      </div>

      {/* Afficher les projets */}
      <div>
        <h3 className="font-semibold">Projets chargés: {projects.length}</h3>
        {isLoading && <p className="text-muted-foreground">Chargement...</p>}
      </div>

      {/* Afficher le thème actuel */}
      <div>
        <h3 className="font-semibold">Thème actuel: {theme}</h3>
      </div>

      {/* Afficher les notifications */}
      {notifications.length > 0 && (
        <div>
          <h3 className="font-semibold">Notifications actives:</h3>
          <ul className="list-disc pl-6">
            {notifications.map(notif => (
              <li key={notif.id}>{notif.message}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
