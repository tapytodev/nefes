import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import Story from "@/components/Story";
import Instructor from "@/components/Instructor";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { aboutData } from "@/data/about.data";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Nefes Atölyesi'nin hikâyesi, eğitmenimiz ve stüdyodan görüntüler.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow={aboutData.hero.eyebrow}
          title={aboutData.hero.title}
          description={aboutData.hero.description}
        />
        <Story />
        <Instructor />
        <Gallery />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
