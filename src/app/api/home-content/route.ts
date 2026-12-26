import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Una sola query en vez de 3 separadas
    let rows: any[] = [];
    try {
      const result = await query(`
        SELECT section, content, image_url 
        FROM page_sections 
        WHERE page = 'home' AND is_active = true
          AND section IN ('welcome', 'pastoral_juvenil', 'msc')
      `);
      rows = result.rows;
    } catch {
      // Table may not exist yet – return empty sections safely
      rows = [];
    }

    const sections: Record<string, any> = {};
    for (const row of rows) {
      sections[row.section === 'pastoral_juvenil' ? 'pastoralJuvenil' : row.section] = row;
    }

    return NextResponse.json({
      success: true,
      data: {
        welcome: sections.welcome || null,
        pastoralJuvenil: sections.pastoralJuvenil || null,
        msc: sections.msc || null,
      },
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error fetching home content:', error);
    return NextResponse.json(
      { success: false, error: 'Error al cargar el contenido' },
      { status: 500 }
    );
  }
}
