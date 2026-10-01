import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MusicPlayer from "@/components/ui/MusicPlayer";
import { getSiteConfig } from "@/lib/db/site-config";

export default async function PublicLayout({
  children,
  hasHero = false,
}: {
  children: React.ReactNode;
  hasHero?: boolean;
}) {
  const { siteConfig, socialLinks } = await getSiteConfig();

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteConfig={siteConfig} socialLinks={socialLinks} />
      <main className={`flex-grow ${!hasHero ? 'pt-[7.5rem]' : ''}`}>{children}</main>
      <Footer siteConfig={siteConfig} socialLinks={socialLinks} />
      <MusicPlayer />
    </div>
  );
}
