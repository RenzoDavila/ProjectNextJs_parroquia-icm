import { NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';
import { getAllWelcomeSlides } from '@/lib/db/welcome-slides';
import { revalidatePath } from 'next/cache';

export async function GET() {
  try {
    const slides = await getAllWelcomeSlides();
    return NextResponse.json({ success: true, data: slides, total: slides.length });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, icon, link_url, link_text, display_order, is_active } = body;

    const result = await query(
      `INSERT INTO welcome_slides (title, description, icon, link_url, link_text, display_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [title, description, icon, link_url, link_text, display_order, is_active]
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
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
