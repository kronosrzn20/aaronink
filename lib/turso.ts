// lib/turso.ts
// Cliente de Turso (SQLite distribuido)

import { createClient } from '@libsql/client';

if (!process.env.TURSO_DATABASE_URL) {
  throw new Error('TURSO_DATABASE_URL no está definida');
}

if (!process.env.TURSO_AUTH_TOKEN) {
  throw new Error('TURSO_AUTH_TOKEN no está definida');
}

export const turso = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// Helper para queries simples
export async function query<T = any>(
  sql: string,
  params: any[] = []
): Promise<T[]> {
  const result = await turso.execute({
    sql,
    args: params,
  });
  return result.rows as T[];
}

// Helper para insert/update/delete que devuelve el ID
export async function execute(
  sql: string,
  params: any[] = []
): Promise<number | undefined> {
  const result = await turso.execute({
    sql,
    args: params,
  });
  return result.lastInsertRowid ? Number(result.lastInsertRowid) : undefined;
}

// Helper para obtener un solo registro
export async function queryOne<T = any>(
  sql: string,
  params: any[] = []
): Promise<T | null> {
  const result = await query<T>(sql, params);
  return result[0] || null;
}

// Helper para transacciones
export async function transaction<T>(
  callback: () => Promise<T>
): Promise<T> {
  await turso.execute('BEGIN');
  try {
    const result = await callback();
    await turso.execute('COMMIT');
    return result;
  } catch (error) {
    await turso.execute('ROLLBACK');
    throw error;
  }
}
