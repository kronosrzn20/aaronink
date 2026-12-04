import { NextResponse } from 'next/server';
import { getAllDesigns, createDesign } from '@/lib/db-queries';

export async function GET() {
  try {
    const designs = await getAllDesigns();
    return NextResponse.json(designs);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener diseños' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = await createDesign(data);
    return NextResponse.json({ id, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear diseño' }, { status: 500 });
  }
}
