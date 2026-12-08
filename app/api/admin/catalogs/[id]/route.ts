import { NextResponse } from 'next/server';
import { updateCategory, deleteCategory } from '@/lib/db-queries';
import { queryOne } from '@/lib/turso';
import { del } from '@vercel/blob';
import type { Category } from '@/types/database';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const data = await request.json();
    await updateCategory(Number(id), data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    
    // Primero obtener la información del catálogo para eliminar la imagen de portada
    const category = await queryOne<Category>(
      'SELECT cover_image_path FROM categories WHERE id = ?',
      [Number(id)]
    );
    
    // Eliminar de la base de datos
    await deleteCategory(Number(id));
    
    // Si el catálogo tenía una imagen de portada en Vercel Blob, eliminarla
    if (category?.cover_image_path && category.cover_image_path.includes('blob.vercel-storage.com')) {
      try {
        await del(category.cover_image_path);
        console.log(`✓ Imagen de portada eliminada de Vercel Blob: ${category.cover_image_path}`);
      } catch (blobError) {
        console.error('Error eliminando imagen de Vercel Blob:', blobError);
        // La eliminación de la BD ya se completó, así que continuamos
      }
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar catálogo:', error);
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}
