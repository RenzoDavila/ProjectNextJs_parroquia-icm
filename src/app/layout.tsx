import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.corazondemariaarequipa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: "Los misioneros claretianos, hijos del Inmaculado Corazón de María te invitamos a ser parte de nuestra comunidad parroquial. Miraflores, Arequipa.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/logos/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logos/logo-parroquia-new.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/logos/logo-parroquia-new.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: "Los misioneros claretianos, hijos del Inmaculado Corazón de María te invitamos a ser parte de nuestra comunidad parroquial. Miraflores, Arequipa.",
    url: siteUrl,
    images: [
      {
        url: "/images/logos/logo-parroquia-new.png",
        width: 512,
        height: 512,
        alt: SITE_CONFIG.name,
      },
    ],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_CONFIG.name,
    description: "Los misioneros claretianos, hijos del Inmaculado Corazón de María te invitamos a ser parte de nuestra comunidad parroquial. Miraflores, Arequipa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Church",
              "name": SITE_CONFIG.name,
              "alternateName": ["Parroquia ICM", "Parroquia Inmaculado Corazón de María"],
              "description": "Los misioneros claretianos, hijos del Inmaculado Corazón de María te invitamos a ser parte de nuestra comunidad parroquial. Miraflores, Arequipa.",
              "url": siteUrl,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": SITE_CONFIG.address,
                "addressLocality": "Miraflores",
                "addressRegion": "Arequipa",
                "addressCountry": "PE"
              },
              "telephone": SITE_CONFIG.phone,
              "sameAs": [
                SOCIAL_LINKS.facebook,
                SOCIAL_LINKS.instagram,
              ].filter(url => url && url !== "#"),
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
