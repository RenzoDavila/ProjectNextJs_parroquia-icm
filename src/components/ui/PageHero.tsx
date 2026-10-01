type PageHeroProps = {
  title: string;
  subtitle?: string;
  imageUrl?: string | null;
};

/**
 * Componente reutilizable para el hero banner de las páginas públicas.
 * Muestra una imagen de fondo con overlay oscuro, título y subtítulo.
 */
export default function PageHero({ title, subtitle, imageUrl }: PageHeroProps) {
  // Imagen por defecto si no se proporciona una
  const defaultImage = 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?q=80&w=2000';
  const bgImage = imageUrl || defaultImage;

  return (
    <section
      className="relative h-[300px] md:h-[400px] bg-cover bg-center"
      style={{
        backgroundImage: `url('${bgImage}')`,
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          {subtitle && (
            <p className="text-lg md:text-xl max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}
