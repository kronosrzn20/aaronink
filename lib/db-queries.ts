// lib/db-queries.ts
// Queries reutilizables para catálogos, diseños y órdenes

import { query, queryOne, execute } from './turso';
import { Category, Design, DesignWithCategory, Order, Setting } from '@/types/database';

// ============================================
// CATÁLOGOS
// ============================================

export async function getAllCategories(visibleOnly = false): Promise<Category[]> {
  const sql = visibleOnly
    ? 'SELECT * FROM categories WHERE is_visible = 1 ORDER BY order_index ASC'
    : 'SELECT * FROM categories ORDER BY order_index ASC';
  return await query<Category>(sql);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return await queryOne<Category>(
    'SELECT * FROM categories WHERE slug = ?',
    [slug]
  );
}

export async function createCategory(data: Partial<Category>): Promise<number | undefined> {
  return await execute(
    `INSERT INTO categories (slug, title, subtitle, description, cover_image_path, price, badge_label, order_index, is_visible)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.slug,
      data.title,
      data.subtitle || null,
      data.description || null,
      data.cover_image_path || null,
      data.price || null,
      data.badge_label || null,
      data.order_index || 0,
      data.is_visible !== undefined ? (data.is_visible ? 1 : 0) : 1,
    ]
  );
}

export async function updateCategory(id: number, data: Partial<Category>): Promise<void> {
  const fields: string[] = [];
  const values: any[] = [];

  if (data.title !== undefined) {
    fields.push('title = ?');
    values.push(data.title);
  }
  if (data.subtitle !== undefined) {
    fields.push('subtitle = ?');
    values.push(data.subtitle);
  }
  if (data.description !== undefined) {
    fields.push('description = ?');
    values.push(data.description);
  }
  if (data.cover_image_path !== undefined) {
    fields.push('cover_image_path = ?');
    values.push(data.cover_image_path);
  }
  if (data.price !== undefined) {
    fields.push('price = ?');
    values.push(data.price);
  }
  if (data.badge_label !== undefined) {
    fields.push('badge_label = ?');
    values.push(data.badge_label);
  }
  if (data.order_index !== undefined) {
    fields.push('order_index = ?');
    values.push(data.order_index);
  }
  if (data.is_visible !== undefined) {
    fields.push('is_visible = ?');
    values.push(data.is_visible ? 1 : 0);
  }

  fields.push("updated_at = datetime('now')");
  values.push(id);

  await execute(
    `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

export async function deleteCategory(id: number): Promise<void> {
  await execute('DELETE FROM categories WHERE id = ?', [id]);
}

// ============================================
// DISEÑOS
// ============================================

export async function getAllDesigns(): Promise<DesignWithCategory[]> {
  return await query<DesignWithCategory>(
    `SELECT d.*, c.title as category_title, c.slug as category_slug
     FROM designs d
     JOIN categories c ON d.category_id = c.id
     ORDER BY d.order_index ASC`
  );
}

export async function getDesignsByCategory(categoryId: number, inStockOnly = false): Promise<Design[]> {
  const sql = inStockOnly
    ? 'SELECT * FROM designs WHERE category_id = ? AND in_stock = 1 ORDER BY order_index ASC'
    : 'SELECT * FROM designs WHERE category_id = ? ORDER BY order_index ASC';
  return await query<Design>(sql, [categoryId]);
}

export async function getDesignByCode(code: string): Promise<Design | null> {
  return await queryOne<Design>(
    'SELECT * FROM designs WHERE code = ?',
    [code]
  );
}

export async function createDesign(data: Partial<Design>): Promise<number | undefined> {
  // Si no hay código, generar uno automáticamente
  let code = data.code;
  if (!code || code.trim() === '') {
    // Generar código basado en category_id y timestamp
    const timestamp = Date.now().toString().slice(-6);
    const categoryPrefix = data.category_id ? `CAT${data.category_id}` : 'DESIGN';
    code = `${categoryPrefix}-${timestamp}`;
  }
  
  return await execute(
    `INSERT INTO designs (code, title, description, image_path, category_id, price, in_stock, order_index, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      code,
      data.title,
      data.description || null,
      data.image_path,
      data.category_id,
      data.price || 0,
      data.in_stock !== undefined ? (data.in_stock ? 1 : 0) : 1,
      data.order_index || 0,
      data.notes || null,
    ]
  );
}

export async function updateDesign(id: number, data: Partial<Design>): Promise<void> {
  const fields: string[] = [];
  const values: any[] = [];

  if (data.title !== undefined) {
    fields.push('title = ?');
    values.push(data.title);
  }
  if (data.description !== undefined) {
    fields.push('description = ?');
    values.push(data.description);
  }
  if (data.image_path !== undefined) {
    fields.push('image_path = ?');
    values.push(data.image_path);
  }
  if (data.category_id !== undefined) {
    fields.push('category_id = ?');
    values.push(data.category_id);
  }
  if (data.price !== undefined) {
    fields.push('price = ?');
    values.push(data.price);
  }
  if (data.in_stock !== undefined) {
    fields.push('in_stock = ?');
    values.push(data.in_stock ? 1 : 0);
  }
  if (data.order_index !== undefined) {
    fields.push('order_index = ?');
    values.push(data.order_index);
  }
  if (data.notes !== undefined) {
    fields.push('notes = ?');
    values.push(data.notes);
  }

  fields.push("updated_at = datetime('now')");
  values.push(id);

  await execute(
    `UPDATE designs SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

export async function deleteDesign(id: number): Promise<void> {
  // Eliminar el diseño de la base de datos
  // La eliminación de la imagen de Vercel Blob se maneja en el endpoint API
  await execute('DELETE FROM designs WHERE id = ?', [id]);
}

export async function toggleDesignStock(id: number): Promise<void> {
  await execute(
    `UPDATE designs SET in_stock = NOT in_stock, updated_at = datetime('now') WHERE id = ?`,
    [id]
  );
}

// ============================================
// SETTINGS
// ============================================

export async function getAllSettings(): Promise<Setting[]> {
  return await query<Setting>('SELECT * FROM settings');
}

export async function getSetting(key: string): Promise<string | null> {
  const result = await queryOne<Setting>(
    'SELECT value FROM settings WHERE key = ?',
    [key]
  );
  return result?.value || null;
}

export async function updateSetting(key: string, value: string): Promise<void> {
  await execute(
    `INSERT OR REPLACE INTO settings (key, value, updated_at)
     VALUES (?, ?, datetime('now'))`,
    [key, value]
  );
}
