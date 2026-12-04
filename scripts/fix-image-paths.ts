import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config({ path: '.env.local' });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

async function fixImagePaths() {
  console.log('🔧 Corrigiendo rutas de imágenes...\n');

  // Mapeo de correcciones
  const corrections = [
    { from: '/designs/brazo/', to: '/designs/brazo-completo/' },
    { from: '/designs/espalda/', to: '/designs/espalda-pecho/' },
    { from: '/designs/cuello/', to: '/designs/cuello/' }, // ya está bien
    { from: '/designs/mujeres/', to: '/designs/mujeres/' }, // ya está bien
    { from: '/designs/mano/', to: '/designs/mano/' }, // ya está bien (mano-y-dedos -> mano)
    { from: '/designs/antebrazo/', to: '/designs/antebrazo/' }, // ya está bien
    { from: '/designs/abdomen/', to: '/designs/abdomen/' }, // ya está bien
  ];

  for (const correction of corrections) {
    if (correction.from === correction.to) continue;

    console.log(`Actualizando: ${correction.from} -> ${correction.to}`);
    
    const result = await client.execute({
      sql: `UPDATE designs SET image_path = REPLACE(image_path, ?, ?) WHERE image_path LIKE ?`,
      args: [correction.from, correction.to, `${correction.from}%`]
    });

    console.log(`  ✓ ${result.rowsAffected} diseños actualizados`);
  }

  // Verificar algunos ejemplos
  console.log('\n📊 Verificando rutas actualizadas...');
  const samples = await client.execute('SELECT code, image_path FROM designs LIMIT 10');
  
  samples.rows.forEach((row: any) => {
    console.log(`  ${row.code}: ${row.image_path}`);
  });

  console.log('\n✅ ¡Rutas corregidas exitosamente!');
}

fixImagePaths()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('❌ Error:', error);
    process.exit(1);
  });
