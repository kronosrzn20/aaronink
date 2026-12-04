import { NextResponse } from 'next/server';
import { query } from '@/lib/turso';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('category_id');
    
    let sql = `
      SELECT 
        d.*,
        c.title as category_title,
        c.slug as category_slug
      FROM designs d
      JOIN categories c ON d.category_id = c.id
      WHERE d.in_stock = 1
    `;
    
    const args: any[] = [];
    
    if (categoryId) {
      sql += ' AND d.category_id = ?';
      args.push(categoryId);
    }
    
    sql += ' ORDER BY d.id ASC';
    
    const designs = await query(sql, args);
    
    return NextResponse.json(designs);
  } catch (error) {
    console.error('Error fetching designs:', error);
    return NextResponse.json({ error: 'Error al cargar diseños' }, { status: 500 });
  }
}
