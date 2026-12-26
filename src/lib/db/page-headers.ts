import { query } from '@/lib/db/postgres';

// Fallbacks por defecto para cada página
const DEFAULT_HEADERS: Record<string, { title: string; subtitle: string; imageUrl: string | null }> = {
  servicios: {
    title: 'Servicios Sacramentales',
    subtitle: 'Bautismo y Matrimonio',
    imageUrl: '/images/bg/servicios-hero.jpeg',
  },
  nosotros: {
    title: 'Nosotros',
    subtitle: 'Parroquia del Inmaculado Corazón de María',
    imageUrl: null,
  },
  horarios: {
    title: 'Horarios',
    subtitle: 'Misas, Secretaría y Atención Pastoral',
    imageUrl: null,
  },
  galeria: {
    title: 'Galería de Fotos',
    subtitle: 'Momentos especiales de nuestra comunidad',
    imageUrl: null,
  },
  contacto: {
    title: 'Contáctanos',
    subtitle: 'Estamos aquí para ayudarte',
    imageUrl: null,
  },
};

export type PageHeader = {
  title: string;
  subtitle: string;
  imageUrl: string | null;
};

/**
 * Obtiene el header de una página específica desde la base de datos.
 * Si no existe en la DB, retorna los valores por defecto.
 */
export async function getPageHeader(slug: string): Promise<PageHeader> {
  const fallback = DEFAULT_HEADERS[slug] || {
    title: slug.charAt(0).toUpperCase() + slug.slice(1),
    subtitle: '',
    imageUrl: null,
  };

  try {
    const result = await query(
      `SELECT title, subtitle, image_url FROM page_headers WHERE page_slug = $1 AND is_active = true`,
      [slug]
    );

    if (result.rows.length > 0) {
      const row = result.rows[0];
      return {
        title: row.title || fallback.title,
        subtitle: row.subtitle || fallback.subtitle,
        imageUrl: row.image_url || fallback.imageUrl,
      };
    }

    return fallback;
  } catch {
    // Si la tabla no existe aún, retornar fallback sin error
    return fallback;
  }
}

/**
 * Obtiene todos los headers de páginas.
 */
export async function getAllPageHeaders() {
  try {
    const result = await query(
      `SELECT id, page_slug, title, subtitle, image_url, is_active, updated_at 
       FROM page_headers 
       ORDER BY page_slug ASC`
    );
    return result.rows;
  } catch {
    return [];
  }
}
