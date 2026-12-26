import { NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';
import { revalidatePath } from 'next/cache';

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const slideId = Number(id);
    if (!Number.isSafeInteger(slideId) || slideId <= 0) {
      return NextResponse.json({ success: false, message: 'Slide no encontrado' }, { status: 404 });
    }

    const body = await request.json();
    const { title, description, image_url, icon, link_url, link_text, display_order, is_active } = body;

    const result = await query(
      `UPDATE welcome_slides 
       SET title = $1, description = $2, image_url = $3, icon = $4, link_url = $5, link_text = $6, display_order = $7, is_active = $8, updated_at = NOW()
       WHERE id = $9 RETURNING *`,
      [title, description, image_url || null, icon, link_url, link_text, display_order, is_active, slideId]
    );

    if (result.rowCount === 0) {
      return NextResponse.json({ success: false, message: 'Slide no encontrado' }, { status: 404 });
    }

    try {
      revalidatePath('/');
    } catch (e) {
      console.error('Error revalidating path:', e);
    }

    return NextResponse.json({ success: true, message: 'Slide actualizado exitosamente', data: result.rows[0] });
  } catch (error) {
    console.error('Error al actualizar slide de bienvenida:', error);
    return NextResponse.json(
      {
        success: false,
        error: process.env.NODE_ENV === 'development' && error instanceof Error
          ? error.message
          : 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const slideId = Number(id);
    if (!Number.isSafeInteger(slideId) || slideId <= 0) {
      return NextResponse.json({ success: false, message: 'Slide no encontrado' }, { status: 404 });
    }

    const result = await query('DELETE FROM welcome_slides WHERE id = $1', [slideId]);

    if (result.rowCount === 0) {
      return NextResponse.json({ success: false, message: 'Slide no encontrado' }, { status: 404 });
    }

    try {
      revalidatePath('/');
    } catch (e) {
      console.error('Error revalidating path:', e);
    }

    return NextResponse.json({ success: true, message: 'Slide eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar slide de bienvenida:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
