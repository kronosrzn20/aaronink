import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Cargar variables de entorno
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

async function addPaidInAdvanceColumn() {
  try {
    console.log('Agregando columna paid_in_advance a la tabla orders...');
    
    // Agregar columna paid_in_advance (default FALSE)
    await client.execute(`
      ALTER TABLE orders 
      ADD COLUMN paid_in_advance INTEGER DEFAULT 0;
    `);
    
    console.log('✅ Columna paid_in_advance agregada exitosamente');
    
    // Actualizar registros existentes: si tienen receipt_image_path, marcarlos como pagado
    await client.execute(`
      UPDATE orders 
      SET paid_in_advance = 1 
      WHERE receipt_image_path IS NOT NULL AND receipt_image_path != '';
    `);
    
    console.log('✅ Registros existentes actualizados');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addPaidInAdvanceColumn();
