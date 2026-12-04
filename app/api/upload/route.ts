import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No se envió ningún archivo' }, { status: 400 });
    }

    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'El archivo debe ser una imagen' }, { status: 400 });
    }

    // Validar tamaño (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'La imagen no debe superar 5MB' }, { status: 400 });
    }

    // Crear nombre único para evitar colisiones
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `designs/${timestamp}-${originalName}`;
    
    // Subir a Vercel Blob
    const blob = await put(filename, file, {
      access: 'public',
    });

    // Retornar la URL pública
    return NextResponse.json({ 
      success: true, 
      url: blob.url,
      filename: blob.pathname
    });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    return NextResponse.json({ 
      error: 'Error al subir la imagen',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
