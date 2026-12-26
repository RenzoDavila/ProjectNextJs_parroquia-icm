ALTER TABLE welcome_slides
ADD COLUMN IF NOT EXISTS image_url TEXT;

INSERT INTO welcome_slides (title, description, icon, link_url, link_text, display_order)
SELECT defaults.title, defaults.description, defaults.icon, defaults.link_url, defaults.link_text, defaults.display_order
FROM (VALUES
  ('Horarios de Misas', 'Consulta los horarios de misas, confesiones y atención de secretaría.', 'clock', '/horarios', 'Ver Horarios', 1),
  ('Servicios Sacramentales', 'Bautismo, Matrimonio y otros sacramentos que ofrecemos en nuestra parroquia.', 'church', '/servicios', 'Ver Servicios', 2),
  ('Contáctanos', 'Estamos aquí para atenderte. Escríbenos o visítanos en nuestra parroquia.', 'phone', '/contacto', 'Ir a Contacto', 3),
  ('Reservar Misa', 'Reserva una misa por tus intenciones especiales de forma fácil y rápida.', 'calendar', '/reservar', 'Reservar Ahora', 4),
  ('Galería de Fotos', 'Revive los mejores momentos de nuestra comunidad parroquial.', 'image', '/galeria', 'Ver Galería', 5),
  ('Nuestra Parroquia', 'Conoce nuestra historia, equipo pastoral y grupos parroquiales.', 'users', '/nosotros', 'Conocer Más', 6)
) AS defaults(title, description, icon, link_url, link_text, display_order)
WHERE NOT EXISTS (
  SELECT 1
  FROM welcome_slides existing
  WHERE existing.display_order = defaults.display_order
);
