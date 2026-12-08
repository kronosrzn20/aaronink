import { NextResponse } from 'next/server';
import { createClient } from '@libsql/client';

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Permitir actualizar status o paid_in_advance
    if (body.status !== undefined) {
      await client.execute({
        sql: `UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?`,
        args: [body.status, id],
      });
    }

    if (body.paid_in_advance !== undefined) {
      await client.execute({
        sql: `UPDATE orders SET paid_in_advance = ?, updated_at = datetime('now') WHERE id = ?`,
        args: [body.paid_in_advance ? 1 : 0, id],
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Error al actualizar la orden' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Primero eliminar los items de la orden
    await client.execute({
      sql: `DELETE FROM order_designs WHERE order_id = ?`,
      args: [id],
    });

    // Luego eliminar la orden
    await client.execute({
      sql: `DELETE FROM orders WHERE id = ?`,
      args: [id],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting order:', error);
    return NextResponse.json({ error: 'Error al eliminar la orden' }, { status: 500 });
  }
}
