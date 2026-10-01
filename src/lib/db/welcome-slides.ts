import { query } from '@/lib/db/postgres';

export type WelcomeSlideData = {
  id: number;
  title: string;
  description: string;
  icon: string;
  link_url: string;
  link_text: string;
  display_order: number;
  is_active?: boolean;
};

export const DEFAULT_SLIDES: WelcomeSlideData[] = [
  { id: -1, title: 'Horarios de Misas', description: 'Consulta los horarios de misas, confesiones y atención de secretaría.', link_url: '/horarios', link_text: 'Ver Horarios', icon: 'clock', display_order: 1 },
  { id: -2, title: 'Servicios Sacramentales', description: 'Bautismo, Matrimonio y otros sacramentos que ofrecemos en nuestra parroquia.', link_url: '/servicios', link_text: 'Ver Servicios', icon: 'church', display_order: 2 },
  { id: -3, title: 'Contáctanos', description: 'Estamos aquí para atenderte. Escríbenos o visítanos en nuestra parroquia.', link_url: '/contacto', link_text: 'Ir a Contacto', icon: 'phone', display_order: 3 },
  { id: -4, title: 'Reservar Misa', description: 'Reserva una misa por tus intenciones especiales de forma fácil y rápida.', link_url: '/reservar', link_text: 'Reservar Ahora', icon: 'calendar', display_order: 4 },
  { id: -5, title: 'Galería de Fotos', description: 'Revive los mejores momentos de nuestra comunidad parroquial.', link_url: '/galeria', link_text: 'Ver Galería', icon: 'image', display_order: 5 },
  { id: -6, title: 'Nuestra Parroquia', description: 'Conoce nuestra historia, equipo pastoral y grupos parroquiales.', link_url: '/nosotros', link_text: 'Conocer Más', icon: 'users', display_order: 6 }
];

export async function getWelcomeSlides(): Promise<WelcomeSlideData[]> {
  try {
    const result = await query(
      'SELECT id, title, description, icon, link_url, link_text, display_order FROM welcome_slides WHERE is_active = true ORDER BY display_order ASC'
    );
    if (result.rows.length === 0) {
      return DEFAULT_SLIDES;
    }
    return result.rows as WelcomeSlideData[];
  } catch (error) {
    console.error('Error fetching welcome slides:', error);
    return DEFAULT_SLIDES;
  }
}

export async function getAllWelcomeSlides(): Promise<WelcomeSlideData[]> {
  try {
    const result = await query(
      'SELECT id, title, description, icon, link_url, link_text, display_order, is_active FROM welcome_slides ORDER BY display_order ASC'
    );
    if (result.rows.length === 0) {
      return DEFAULT_SLIDES.map(s => ({ ...s, is_active: true }));
    }
    return result.rows as WelcomeSlideData[];
  } catch (error) {
    console.error('Error fetching all welcome slides:', error);
    return DEFAULT_SLIDES.map(s => ({ ...s, is_active: true }));
  }
}
