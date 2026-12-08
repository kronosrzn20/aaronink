import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

async function updateOrdersTables() {
  console.log('🔄 Actualizando tablas de órdenes...\n');

  try {
    // Verificar columnas existentes en orders
    const ordersInfo = await client.execute('PRAGMA table_info(orders);');
    const ordersColumns = ordersInfo.rows.map((row: any) => row.name);
    
    // Agregar columnas faltantes a orders
    if (!ordersColumns.includes('client_email')) {
      console.log('➕ Agregando columna client_email...');
      await client.execute('ALTER TABLE orders ADD COLUMN client_email TEXT;');
      console.log('✅ Columna client_email agregada');
    }

    if (!ordersColumns.includes('receipt_image_path')) {
      console.log('➕ Agregando columna receipt_image_path...');
      await client.execute('ALTER TABLE orders ADD COLUMN receipt_image_path TEXT;');
      console.log('✅ Columna receipt_image_path agregada');
    }

    if (!ordersColumns.includes('total_amount')) {
      console.log('➕ Agregando columna total_amount...');
      await client.execute('ALTER TABLE orders ADD COLUMN total_amount REAL DEFAULT 0;');
      console.log('✅ Columna total_amount agregada');
    }

    // Verificar columnas existentes en order_designs
    const orderDesignsInfo = await client.execute('PRAGMA table_info(order_designs);');
    const orderDesignsColumns = orderDesignsInfo.rows.map((row: any) => row.name);
    
    // Agregar columnas faltantes a order_designs
    if (!orderDesignsColumns.includes('quantity')) {
      console.log('➕ Agregando columna quantity a order_designs...');
      await client.execute('ALTER TABLE order_designs ADD COLUMN quantity INTEGER DEFAULT 1;');
      console.log('✅ Columna quantity agregada');
    }

    if (!orderDesignsColumns.includes('price_at_purchase')) {
      console.log('➕ Agregando columna price_at_purchase a order_designs...');
      await client.execute('ALTER TABLE order_designs ADD COLUMN price_at_purchase REAL DEFAULT 0;');
      console.log('✅ Columna price_at_purchase agregada');
    }

    // Verificar resultados
    console.log('\n📋 Estructura actualizada de orders:');
    const ordersResult = await client.execute('PRAGMA table_info(orders);');
    ordersResult.rows.forEach((row: any) => {
      console.log(`  ${row.name} (${row.type})`);
    });

    console.log('\n📋 Estructura actualizada de order_designs:');
    const orderDesignsResult = await client.execute('PRAGMA table_info(order_designs);');
    orderDesignsResult.rows.forEach((row: any) => {
      console.log(`  ${row.name} (${row.type})`);
    });

    console.log('\n✅ Migración completada exitosamente');
  } catch (error) {
    console.error('❌ Error durante la migración:', error);
    throw error;
  }
}

updateOrdersTables()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });
