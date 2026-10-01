import { NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';
import { revalidatePath } from 'next/cache';

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, icon, link_url, link_text, display_order, is_active } = body;

    const result = await query(
      `UPDATE welcome_slides 
       SET title = $1, description = $2, icon = $3, link_url = $4, link_text = $5, display_order = $6, is_active = $7, updated_at = NOW()
       WHERE id = $8 RETURNING *`,
      [title, description, icon, link_url, link_text, display_order, is_active, id]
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
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    const { id } = await params;

    const result = await query('DELETE FROM welcome_slides WHERE id = $1', [id]);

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
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
