import Link from "next/link";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { footerData } from "@/data/footer.data";
import { contactData } from "@/data/contact.data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <div className="font-serif text-2xl tracking-tight text-foreground mb-3">
              {footerData.brand}
            </div>
            <p className="font-serif italic text-lg text-muted-foreground">
              {footerData.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-4">
              Bağlantılar
            </div>
            <ul className="space-y-2.5">
              {footerData.columns[0].links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-4">
              İletişim
            </div>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5 text-foreground/80">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-primary" strokeWidth={1.6} />
                {contactData.address}
              </li>
              <li>
                <a
                  href={`tel:${contactData.phoneIntl}`}
                  className="flex items-center gap-2.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                  {contactData.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactData.email}`}
                  className="flex items-center gap-2.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                  {contactData.email}
                </a>
              </li>
              <li>
                <a
                  href={contactData.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-foreground/80 hover:text-foreground transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                  {contactData.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} {footerData.brand}. Tüm hakları saklıdır.
          </div>
          <div className="opacity-70">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              tapy.to
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
