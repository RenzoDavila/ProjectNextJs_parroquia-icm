import { NextResponse } from 'next/server';
import { getWelcomeSlides } from '@/lib/db/welcome-slides';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const slides = await getWelcomeSlides();
    return NextResponse.json(
      { success: true, data: slides },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error al obtener slides públicos de bienvenida:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
