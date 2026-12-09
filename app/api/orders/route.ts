import { NextResponse } from 'next/server';
import { createClient } from '@libsql/client';

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || '',
  authToken: process.env.TURSO_AUTH_TOKEN || '',
});

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Generar número de orden
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const orderNumber = `ORD-${timestamp}-${random}`;
    
    // Insertar orden
    const orderResult = await client.execute({
      sql: `INSERT INTO orders (
        order_number, 
        client_name, 
        client_phone, 
        client_email,
        delivery_mode, 
        delivery_agency, 
        client_notes, 
        receipt_image_path,
        total_amount,
        paid_in_advance,
        status,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'), datetime('now'))`,
      args: [
        orderNumber,
        data.client_name,
        data.client_phone,
        data.client_email || null,
        data.delivery_mode,
        data.delivery_agency || null,
        data.client_notes || null,
        data.receipt_image_path,
        data.total_amount,
        data.paid_in_advance ? 1 : 0,
      ],
    });
    
    const orderId = orderResult.lastInsertRowid;
    
    // Insertar items de la orden
    for (const item of data.items) {
      await client.execute({
        sql: `INSERT INTO order_designs (order_id, design_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)`,
        args: [orderId, item.design_id, item.quantity, item.price_at_purchase],
      });
    }
    
    return NextResponse.json({ 
      success: true, 
      order_id: Number(orderId),
      order_number: orderNumber 
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Error al crear la orden' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderNumber = searchParams.get('order_number');
    
    if (orderNumber) {
      // Obtener una orden específica con sus items
      const orderResult = await client.execute({
        sql: `SELECT * FROM orders WHERE order_number = ?`,
        args: [orderNumber],
      });
      
      if (orderResult.rows.length === 0) {
        return NextResponse.json([]);
      }
      
      const order = orderResult.rows[0];
      
      // Obtener los items de la orden con información del diseño
      const itemsResult = await client.execute({
        sql: `
          SELECT 
            od.quantity,
            od.price_at_purchase,
            d.title as design_title,
            d.code as design_code,
            d.image_path as design_image
          FROM order_designs od
          LEFT JOIN designs d ON od.design_id = d.id
          WHERE od.order_id = ?
        `,
        args: [order.id],
      });
      
      console.log('Order ID:', order.id, 'Items found:', itemsResult.rows.length); // Debug
      
      return NextResponse.json([{
        ...order,
        items: itemsResult.rows
      }]);
    }
    
    // Obtener todas las órdenes
    const result = await client.execute(`
      SELECT * FROM orders 
      ORDER BY created_at DESC
    `);
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Error al obtener órdenes' }, { status: 500 });
  }
}
