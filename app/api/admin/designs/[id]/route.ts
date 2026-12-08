import { NextResponse } from 'next/server';
import { updateDesign, deleteDesign, toggleDesignStock } from '@/lib/db-queries';
import { queryOne } from '@/lib/turso';
import { del } from '@vercel/blob';
import type { Design } from '@/types/database';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const data = await request.json();
    await updateDesign(Number(id), data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al actualizar' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    
    // Primero obtener la información del diseño para eliminar la imagen
    const design = await queryOne<Design>(
      'SELECT image_path FROM designs WHERE id = ?',
      [Number(id)]
    );
    
    // Eliminar de la base de datos
    await deleteDesign(Number(id));
    
    // Si el diseño tenía una imagen en Vercel Blob, eliminarla
    if (design?.image_path && design.image_path.includes('blob.vercel-storage.com')) {
      try {
        // Eliminar el blob usando la URL completa
        await del(design.image_path);
        console.log(`✓ Imagen eliminada de Vercel Blob: ${design.image_path}`);
      } catch (blobError) {
        // Log pero no fallar si la imagen no se puede eliminar
        console.error('Error eliminando imagen de Vercel Blob:', blobError);
        // La eliminación de la BD ya se completó, así que continuamos
      }
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar diseño:', error);
    return NextResponse.json({ error: 'Error al eliminar' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await toggleDesignStock(Number(id));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error al cambiar stock' }, { status: 500 });
  }
}
