import { NextResponse } from 'next/server';
import { createClient } from '@libsql/client';

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const result = await client.execute({
      sql: `
        SELECT 
          od.design_id,
          od.quantity,
          od.price_at_purchase,
          d.title as design_title,
          d.code as design_code,
          d.image_path as design_image
        FROM order_designs od
        JOIN designs d ON od.design_id = d.id
        WHERE od.order_id = ?
        ORDER BY od.id
      `,
      args: [id],
    });

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching order items:', error);
    return NextResponse.json({ error: 'Error al obtener items' }, { status: 500 });
  }
}
