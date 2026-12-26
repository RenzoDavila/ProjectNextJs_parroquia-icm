import { NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';
import { getAllWelcomeSlides } from '@/lib/db/welcome-slides';
import { revalidatePath } from 'next/cache';

export async function GET() {
  try {
    const slides = await getAllWelcomeSlides();
    return NextResponse.json({ success: true, data: slides, total: slides.length });
  } catch (error) {
    console.error('Error al obtener slides de bienvenida:', error);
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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, image_url, icon, link_url, link_text, display_order, is_active } = body;

    const result = await query(
      `INSERT INTO welcome_slides (title, description, image_url, icon, link_url, link_text, display_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [title, description, image_url || null, icon, link_url, link_text, display_order, is_active]
    );

    try {
      revalidatePath('/');
    } catch (e) {
      console.error('Error revalidating path:', e);
    }

    return NextResponse.json(
      { success: true, message: 'Slide creado exitosamente', data: result.rows[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error al crear slide de bienvenida:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
