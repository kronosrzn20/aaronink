import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

async function addPriceColumn() {
  console.log('🔄 Agregando columnas price y description a la tabla designs...\n');

  try {
    // Verificar si la columna price ya existe
    const tableInfo = await client.execute('PRAGMA table_info(designs);');
    const columns = tableInfo.rows.map((row: any) => row.name);
    
    if (!columns.includes('price')) {
      console.log('➕ Agregando columna price...');
      await client.execute('ALTER TABLE designs ADD COLUMN price REAL DEFAULT 0;');
      console.log('✅ Columna price agregada correctamente');
    } else {
      console.log('ℹ️  La columna price ya existe');
    }

    if (!columns.includes('description')) {
      console.log('➕ Agregando columna description...');
      await client.execute('ALTER TABLE designs ADD COLUMN description TEXT;');
      console.log('✅ Columna description agregada correctamente');
    } else {
      console.log('ℹ️  La columna description ya existe');
    }

    // Verificar el resultado
    console.log('\n📋 Estructura actualizada de la tabla designs:');
    const result = await client.execute('PRAGMA table_info(designs);');
    result.rows.forEach((row: any) => {
      console.log(`  ${row.name} (${row.type})`);
    });

    console.log('\n✅ Migración completada exitosamente');
  } catch (error) {
    console.error('❌ Error durante la migración:', error);
    throw error;
  }
}

addPriceColumn()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });
