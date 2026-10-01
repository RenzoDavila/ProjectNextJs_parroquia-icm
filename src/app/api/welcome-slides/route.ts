import { NextResponse } from 'next/server';
import { getWelcomeSlides } from '@/lib/db/welcome-slides';

export async function GET() {
  try {
    const slides = await getWelcomeSlides();
    return NextResponse.json(
      { success: true, data: slides },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
