/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['uploadthing.com', 'utfs.io'],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
    // Turbopack est plus rapide que webpack
    // turbotrace: {},
  },
  // Optimisations de performance
  swcMinify: true,
  // Désactiver l'optimisation des fonts si problème réseau
  optimizeFonts: false,
  // Optimiser les modules (compatible webpack ET turbopack)
  modularizeImports: {
    'lucide-react': {
      transform: 'lucide-react/dist/esm/icons/{{kebabCase member}}',
      skipDefaultConversion: true,
    },
  },
};

export default nextConfig;
