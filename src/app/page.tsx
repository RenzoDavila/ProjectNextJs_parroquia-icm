import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import HeroSlider from "@/components/ui/HeroSlider";
import WelcomeSlider from "@/components/ui/WelcomeSlider";
import ResilientImage from "@/components/ui/ResilientImage";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SocialMediaSection } from "@/components/ui/SocialEmbed";
import { EXTERNAL_LINKS, SITE_CONFIG, PAYMENT_INFO } from "@/lib/constants";
import { getHomePageData } from "@/lib/db/home-data";
import { getSiteConfig } from "@/lib/db/site-config";
import { getPublicSiteSettings } from "@/lib/db/site-settings";
import { getWelcomeSlides } from "@/lib/db/welcome-slides";

export const dynamic = 'force-dynamic';

// Datos de fallback (si la DB falla o está vacía)
const fallbackServices = [
  {
    id: 1,
    icon: "clock" as const,
    title: "Horarios y Servicios",
    description:
      "Consulta los horarios de misas, confesiones y servicios parroquiales.",
    link_url: "/horarios",
  },
  {
    id: 2,
    icon: "calendar" as const,
    title: "Reservaciones",
    description: "Reserva misas, bautizos, matrimonios y otros sacramentos.",
    link_url: "/reservar",
  },
  {
    id: 3,
    icon: "heart" as const,
    title: "Servicios Pastorales",
    description:
      "Conoce nuestros grupos pastorales y actividades comunitarias.",
    link_url: "/servicios",
  },
];

const fallbackInterestPages = [
  {
    id: 1,
    title: "Catequesis",
    image_url:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400",
    link_url: "#",
  },
  {
    id: 2,
    title: "Cáritas",
    image_url:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400",
    link_url: "#",
  },
  {
    id: 3,
    title: "Jóvenes",
    image_url:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400",
    link_url: "#",
  },
  {
    id: 4,
    title: "Familias",
    image_url:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400",
    link_url: "#",
  },
];

const fallbackBanners = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=2000",
    title: "Bienvenidos",
    subtitle: "Parroquia Inmaculado Corazón de María",
    description:
      "Una comunidad de fe, esperanza y amor en el corazón de Arequipa",
  },
];

export default async function HomePage() {
  const [data, { siteConfig }, welcomeSlides, publicSettings] = await Promise.all([
    getHomePageData(),
    getSiteConfig(),
    getWelcomeSlides(),
    getPublicSiteSettings(),
  ]);

  const banners = data?.banners?.length ? data.banners : fallbackBanners;
  const services = data?.services?.length ? data.services : fallbackServices;
  const interestPages = data?.interestPages?.length
    ? data.interestPages
    : fallbackInterestPages;
  const pageContent = data?.pageContent;
  const donationInfo = data?.donationInfo || {
    title: 'Apoya a Nuestra Parroquia',
    subtitle: 'Tu aporte hace la diferencia',
    bank_name: PAYMENT_INFO.banco,
    account_type: 'Cuenta Corriente',
    account_number: PAYMENT_INFO.cuenta,
    cci: PAYMENT_INFO.cci,
    account_holder: PAYMENT_INFO.titular,
    is_active: true,
  };

  return (
    <PublicLayout hasHero>
      <main>
        {/* SEO: h1 oculto visualmente pero visible para Google */}
        <h1 className="sr-only">
          Parroquia del Inmaculado Corazón de María - Miraflores, Arequipa
        </h1>
        <HeroSlider slides={banners} />

        <section className="relative py-8 overflow-hidden min-h-[80vh] w-full flex items-center">
          <div className="absolute inset-0 z-0">
            <ResilientImage
              src={publicSettings.homeSliderBackgroundUrl || "/images/bg/bienvenidos-bg.jpg"}
              alt="Fondo Bienvenidos"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/20 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/30">
              <WelcomeSlider slides={welcomeSlides} />
            </div>
          </div>
        </section>



        {/* Sección Donaciones Compacta */}
        {donationInfo && donationInfo.is_active && (
          <section className="py-10 bg-gradient-to-r from-[#002F57] to-[#003d6b]">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0 text-center md:text-left">
                    <h3 className="text-lg font-bold text-white">
                      {donationInfo.title || 'Apoya a Nuestra Parroquia'}
                    </h3>
                    <p className="text-sm text-white/70 mt-1">
                      {donationInfo.subtitle || 'Tu aporte hace la diferencia'}
                    </p>
                  </div>
                  <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-3 w-full">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-[#6DFFE5] font-semibold">Banco</span>
                      <p className="text-white font-bold text-sm mt-0.5">{donationInfo.bank_name}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-[#6DFFE5] font-semibold">{donationInfo.account_type || 'Cuenta'}</span>
                      <p className="text-white font-mono font-bold text-sm mt-0.5 select-all">{donationInfo.account_number}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-[#6DFFE5] font-semibold">CCI</span>
                      <p className="text-white font-mono font-bold text-sm mt-0.5 select-all">{donationInfo.cci}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-[#6DFFE5] font-semibold">Titular</span>
                      <p className="text-white font-bold text-xs mt-0.5 leading-tight">{donationInfo.account_holder}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Síguenos"
              subtitle="En redes sociales"
              centered
            />
            <div className="mt-12">
              <SocialMediaSection />
            </div>
          </div>
        </section>

        <section className="relative py-24 overflow-hidden">
          {/* Fondo con Parallax */}
          <div className="absolute inset-0 z-0">
            <ResilientImage
              src="/images/bg/gallery-bg.jpg"
              alt="Galería de fotos"
              fill
              sizes="100vw"
              className="object-cover"
              style={{ transform: "scale(1.1)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80" />
          </div>

          {/* Contenido */}
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-12 max-w-4xl mx-auto border border-white/10">
              <SectionHeading
                title="Galería de Fotos"
                subtitle="Nuestros momentos"
                centered
                light
              />
              <p className="text-lg text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
                Revive los mejores momentos de nuestra comunidad parroquial a
                través de nuestra galería fotográfica.
              </p>
              <Link
                href="/galeria"
                className="inline-flex items-center justify-center border-2 border-white text-white bg-transparent hover:bg-white hover:text-gray-900 transition-all duration-300 px-8 py-3 text-lg font-semibold rounded-full hover:scale-105 active:scale-95"
              >
                Ver Galería
              </Link>
            </div>
          </div>

          {/* Decoración adicional */}
          <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white/20 rounded-full" />
          <div className="absolute bottom-10 right-10 w-32 h-32 border-4 border-white/10 rounded-full" />
        </section>

        <section className="py-16 bg-gradient-to-r from-primary to-primary-dark">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  {pageContent?.pastoralJuvenil?.content.title ||
                    "Pastoral Juvenil"}
                </h2>
                <p className="text-lg mb-6 text-white/90">
                  {pageContent?.pastoralJuvenil?.content.description ||
                    "Un espacio para jóvenes donde compartimos nuestra fe, realizamos actividades de formación y servicio, y construimos una comunidad de amistad en Cristo."}
                </p>

                {/* Redes Sociales */}
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/pjvc.aqp?igshid=1ufwoqa78jqdv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/pastoraljuvenilvocacionalclaretianaAqp/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                    aria-label="Facebook"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.tiktok.com/@pjvc.aqp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center w-12 h-12 rounded-full bg-black text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                    aria-label="TikTok"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
                <ResilientImage
                  src={
                    pageContent?.pastoralJuvenil?.image_url ||
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600"
                  }
                  alt="Pastoral Juvenil"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 relative h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
                <ResilientImage
                  src={"/images/home/misioneros.jpg"}
                  alt="Provincia Perú-Bolivia MSC"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
                  {pageContent?.msc?.content.title ||
                    "Provincia Perú - Bolivia"}
                </h2>
                <h3 className="text-xl text-primary mb-4">
                  {pageContent?.msc?.content.subtitle ||
                    "Misioneros del Sagrado Corazón de Jesús"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {pageContent?.msc?.content.description ||
                    "Somos parte de la Congregación de los Misioneros del Sagrado Corazón de Jesús (MSC), fundada por el P. Julio Chevalier en Francia en 1854. Nuestra misión es llevar el amor del Corazón de Jesús a todos los pueblos."}
                </p>
                <Button
                  href={
                    pageContent?.msc?.content.buttonUrl ||
                    EXTERNAL_LINKS.peruBolivia.website
                  }
                  variant="primary"
                  external
                >
                  {pageContent?.msc?.content.buttonText ||
                    "Conoce más sobre los MSC"}
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Páginas de Interés"
              subtitle="Recursos adicionales"
              centered
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {interestPages.map((page: any) => (
                <Link
                  key={page.id}
                  href={page.link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative h-40 rounded-lg overflow-hidden shadow-lg"
                >
                  <ResilientImage
                    src={page.image_url || "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400"}
                    alt={page.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="px-8 text-white font-semibold text-lg text-center">
                      {page.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PublicLayout>
  );
}
