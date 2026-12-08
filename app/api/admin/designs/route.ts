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
    
    // Validación básica
    if (!data.title || !data.category_id || data.category_id === 0) {
      return NextResponse.json(
        { error: 'Título y catálogo son requeridos' }, 
        { status: 400 }
      );
    }
    
    const id = await createDesign(data);
    return NextResponse.json({ id, success: true });
  } catch (error) {
    console.error('Error al crear diseño:', error);
    return NextResponse.json({ 
      error: 'Error al crear diseño',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
