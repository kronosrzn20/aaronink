import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

async function checkSchema() {
  console.log('🔍 Verificando estructura de la tabla categories...\n');

  const result = await client.execute('PRAGMA table_info(categories);');
  
  console.log('Columnas en la tabla categories:');
  result.rows.forEach((row: any) => {
    console.log(`  ${row.name} (${row.type})`);
  });
}

checkSchema()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });
