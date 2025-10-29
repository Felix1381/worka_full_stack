import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(__dirname, '../.env.local') });

async function testConnection() {
  console.log('🔍 Test de connexion...\n');
  
  // Vérifier les variables d'environnement
  console.log('📋 Variables d\'environnement:');
  console.log('  MONGODB_URI:', process.env.MONGODB_URI ? '✅ Définie' : '❌ Manquante');
  console.log('  NEXTAUTH_SECRET:', process.env.NEXTAUTH_SECRET ? '✅ Définie' : '❌ Manquante');
  console.log('  NEXTAUTH_URL:', process.env.NEXTAUTH_URL || '❌ Manquante');
  
  if (!process.env.MONGODB_URI) {
    console.error('\n❌ MONGODB_URI n\'est pas définie dans .env.local');
    process.exit(1);
  }
  
  if (!process.env.NEXTAUTH_SECRET || process.env.NEXTAUTH_SECRET === 'your-super-secret-key-change-this-in-production') {
    console.error('\n❌ NEXTAUTH_SECRET doit être changée dans .env.local');
    console.log('   Générez-en une avec: openssl rand -base64 32');
    process.exit(1);
  }
  
  // Tester la connexion MongoDB
  console.log('\n🔌 Test de connexion MongoDB...');
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion MongoDB réussie !');
    
    // Tester une requête
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`✅ ${collections.length} collection(s) trouvée(s):`);
    collections.forEach(col => console.log(`   - ${col.name}`));
    
    // Compter les documents
    const User = mongoose.connection.collection('users');
    const userCount = await User.countDocuments();
    console.log(`\n👥 ${userCount} utilisateur(s) dans la base`);
    
    const Project = mongoose.connection.collection('projects');
    const projectCount = await Project.countDocuments();
    console.log(`📁 ${projectCount} projet(s) dans la base`);
    
    console.log('\n✅ Tout fonctionne correctement !');
    
  } catch (error) {
    console.error('\n❌ Erreur de connexion MongoDB:');
    console.error(error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

testConnection();
