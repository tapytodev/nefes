import Nav from "@/components/Nav";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "İletişim",
  description:
    "Nefes Atölyesi ile iletişime geç — adres, telefon, e-posta ve çalışma saatleri.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          eyebrow="İletişim"
          title="Bize ulaşmak çok kolay."
          description="WhatsApp, telefon veya e-posta — sana uygun olan hangisiyse."
        />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
