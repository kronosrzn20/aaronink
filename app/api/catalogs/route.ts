import { NextResponse } from 'next/server';
import { query } from '@/lib/turso';
import { Category } from '@/types/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const catalogs = await query<Category>(
      'SELECT * FROM categories WHERE is_visible = 1 ORDER BY order_index ASC'
    );
    
    return NextResponse.json(catalogs);
  } catch (error) {
    console.error('Error fetching catalogs:', error);
    return NextResponse.json({ error: 'Error al cargar catálogos' }, { status: 500 });
  }
}
