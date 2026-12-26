import { NextResponse } from 'next/server';
import { query } from '@/lib/db/postgres';

export const dynamic = 'force-dynamic';

/**
 * GET /api/page-headers
 * Obtiene los headers de páginas (público, con cache)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    let result;
    if (slug) {
      result = await query(
        `SELECT page_slug, title, subtitle, image_url 
         FROM page_headers 
         WHERE page_slug = $1 AND is_active = true`,
        [slug]
      );
    } else {
      result = await query(
        `SELECT page_slug, title, subtitle, image_url 
         FROM page_headers 
         WHERE is_active = true 
         ORDER BY page_slug ASC`
      );
    }

    return NextResponse.json(
      { success: true, data: slug ? result.rows[0] || null : result.rows },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error al obtener page headers:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener los headers' },
      { status: 500 }
    );
  }
}
