import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { query, handleDbError } from '@/lib/db/postgres';

/**
 * GET /api/admin/page-headers
 * Lista todos los headers de páginas (incluyendo inactivos)
 */
export async function GET() {
  try {
    const result = await query(
      `SELECT id, page_slug, title, subtitle, image_url, is_active, updated_at
       FROM page_headers
       ORDER BY page_slug ASC`
    );

    return NextResponse.json({
      success: true,
      data: result.rows,
      total: result.rowCount,
    });
  } catch (error) {
    console.error('Error al obtener page headers:', error);
    const errorResult = handleDbError(error);
    return NextResponse.json(
      { success: false, error: errorResult.error },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/admin/page-headers
 * Actualiza un header de página específico
 */
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { page_slug, title, subtitle, image_url } = body;

    if (!page_slug) {
      return NextResponse.json(
        { success: false, error: 'page_slug es obligatorio' },
        { status: 400 }
      );
    }

    if (!title) {
      return NextResponse.json(
        { success: false, error: 'El título es obligatorio' },
        { status: 400 }
      );
    }

    // Upsert: actualizar si existe, insertar si no
    const result = await query(
      `INSERT INTO page_headers (page_slug, title, subtitle, image_url, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (page_slug)
       DO UPDATE SET
         title = EXCLUDED.title,
         subtitle = EXCLUDED.subtitle,
         image_url = EXCLUDED.image_url,
         updated_at = NOW()
       RETURNING *`,
      [page_slug, title, subtitle || null, image_url || null]
    );

    try {
      revalidatePath(`/${page_slug}`);
      revalidatePath('/');
    } catch (e) {
      console.error('Error revalidating path:', e);
    }

    return NextResponse.json({
      success: true,
      message: 'Header actualizado exitosamente',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error al actualizar page header:', error);
    const errorResult = handleDbError(error);
    return NextResponse.json(
      { success: false, error: errorResult.error },
      { status: 500 }
    );
  }
}
