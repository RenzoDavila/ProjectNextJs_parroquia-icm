import PublicLayout from "@/components/layout/PublicLayout";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ui/ContactForm";
import { getSiteConfig } from "@/lib/db/site-config";
import { getPageHeader } from "@/lib/db/page-headers";

export const dynamic = 'force-dynamic';

export default async function ContactoPage() {
  const { siteConfig } = await getSiteConfig();
  const hero = await getPageHeader('contacto');

  return (
    <PublicLayout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        imageUrl={hero.imageUrl}
      />
      <ContactForm
        siteConfig={{
          phone: siteConfig.phone,
          email: siteConfig.email,
          address: siteConfig.address,
          city: siteConfig.city,
          whatsapp: siteConfig.whatsapp,
        }}
      />
    </PublicLayout>
  );
}
