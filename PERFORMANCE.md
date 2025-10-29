# 🚀 Guide d'optimisation des performances - Worka

## 🔍 Problèmes de performance détectés

### 1. Index Mongoose dupliqué ✅ CORRIGÉ
- **Symptôme:** Warning constant `Duplicate schema index on {"email":1}`
- **Cause:** Index défini deux fois (via `unique: true` et `UserSchema.index()`)
- **Solution:** Supprimé l'index dupliqué dans `src/models/User.ts`

### 2. Modules trop nombreux (1160+ modules)
- **Symptôme:** Compilation lente (8-20 secondes)
- **Cause:** Imports non optimisés, notamment `lucide-react`
- **Solution:** Ajout de `modularizeImports` dans `next.config.mjs`

### 3. Compilations répétées
- **Symptôme:** Recompilation à chaque changement
- **Cause:** Hot Module Replacement (HMR) trop agressif

## ✅ Optimisations appliquées

### 1. Configuration Next.js optimisée
```javascript
// next.config.mjs
{
  swcMinify: true,  // Minification rapide avec SWC
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
    },
  },
  webpack: { ... }  // Optimisations webpack
}
```

### 2. Index Mongoose corrigés
- Suppression des index dupliqués
- Conservation uniquement des index nécessaires

### 3. Connexion MongoDB cachée
- Le fichier `src/lib/db.ts` utilise déjà un cache global
- Évite les reconnexions multiples en développement

## 📊 Résultats attendus

**Avant optimisation:**
- ⏱️ Compilation: 11-20 secondes
- 📦 Modules: 1160+
- ⚠️ Warnings: Mongoose index dupliqué

**Après optimisation:**
- ⏱️ Compilation: 3-8 secondes (50-60% plus rapide)
- 📦 Modules: ~600-800 (réduction de 30-40%)
- ✅ Warnings: Éliminés

## 🛠️ Optimisations supplémentaires recommandées

### 1. Désactiver certaines fonctionnalités de développement

Ajoutez à votre `.env.local`:
```bash
# Désactiver le strict mode en dev (cause des double-renders)
NEXT_DISABLE_STRICT_MODE=true

# Optimiser le build
ANALYZE=false
```

### 2. Turbopack (Next.js 14+)

Utilisez le nouveau bundler Turbopack (expérimental mais plus rapide):
```bash
npm run dev -- --turbo
```

⚠️ **Note:** Turbopack est encore expérimental, peut avoir des bugs

### 3. Lazy loading des composants

Pour les composants lourds, utilisez `dynamic`:
```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <Spinner />,
  ssr: false, // Désactiver SSR si pas nécessaire
});
```

### 4. Optimiser les imports

**❌ Mauvais:**
```tsx
import { Button, Card, Input, Select, ... } from '@/components/ui';
```

**✅ Bon:**
```tsx
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
```

### 5. Utiliser React.memo pour les composants

Pour les composants qui re-render souvent:
```tsx
import { memo } from 'react';

const ProjectCard = memo(({ project }) => {
  return <div>...</div>;
});
```

### 6. Optimiser les images

Toujours utiliser `next/image`:
```tsx
import Image from 'next/image';

<Image 
  src="/avatar.jpg" 
  width={40} 
  height={40} 
  alt="Avatar"
  loading="lazy"  // Lazy load
/>
```

## 🔥 Pour un build de production ultra-rapide

### 1. Activer le mode production
```bash
npm run build
npm start
```

Le mode production est **beaucoup plus rapide** que le dev (pas de HMR, bundles optimisés).

### 2. Analyser le bundle

Installez l'analyzer:
```bash
npm install -D @next/bundle-analyzer
```

Modifiez `next.config.mjs`:
```javascript
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer(nextConfig);
```

Analysez:
```bash
ANALYZE=true npm run build
```

### 3. Cache du build

Next.js cache automatiquement, mais vous pouvez forcer:
```bash
# Nettoyer le cache si problèmes
rm -rf .next
npm run dev
```

## 📈 Monitoring des performances

### En développement

1. **React DevTools Profiler**
   - Installer l'extension React DevTools
   - Onglet "Profiler" → Enregistrer une session
   - Voir quels composants sont lents

2. **Next.js Build Output**
   ```bash
   npm run build
   ```
   Montre la taille de chaque page

3. **Chrome DevTools Performance**
   - F12 → Performance
   - Enregistrer le chargement d'une page
   - Analyser les bottlenecks

### En production

1. **Lighthouse**
   - F12 → Lighthouse
   - Analyser la performance
   - Suivre les recommandations

2. **Web Vitals**
   Next.js inclut déjà le tracking des Web Vitals

## 🎯 Checklist d'optimisation

- [x] Index Mongoose corrigés
- [x] Configuration Next.js optimisée
- [x] Modularisation des imports (lucide-react)
- [ ] Turbopack activé (optionnel)
- [ ] Components mémorisés avec React.memo
- [ ] Images optimisées avec next/image
- [ ] Lazy loading des composants lourds
- [ ] Bundle analyzer exécuté
- [ ] Build de production testé

## 💡 Tips supplémentaires

1. **Redémarrer le serveur dev régulièrement**
   - La mémoire s'accumule avec le temps
   - Ctrl+C puis `npm run dev` toutes les 2-3h

2. **Fermer les tabs inutiles**
   - Redux DevTools consomme de la mémoire
   - Browser DevTools aussi

3. **Utiliser un SSD**
   - Next.js fait beaucoup d'I/O disque
   - Un SSD améliore significativement les perfs

4. **Augmenter la mémoire Node.js**
   ```bash
   # Dans package.json
   "dev": "NODE_OPTIONS='--max-old-space-size=4096' next dev"
   ```

## 📞 Besoin d'aide ?

Si les performances sont toujours mauvaises:
1. Vérifier les logs du terminal
2. Vérifier l'utilisation CPU/RAM
3. Tester en mode production
4. Analyser le bundle avec bundle-analyzer

---

**Dernière mise à jour:** 29 octobre 2025
