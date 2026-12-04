import { NextResponse } from 'next/server';
import { getAllCategories, createCategory } from '@/lib/db-queries';

export async function GET() {
  try {
    const categories = await getAllCategories();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener catálogos' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const id = await createCategory(data);
    return NextResponse.json({ id, success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear catálogo' }, { status: 500 });
  }
}
