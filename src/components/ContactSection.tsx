"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { contactData, whatsappHref } from "@/data/contact.data";

export default function ContactSection() {
  return (
    <section className="pb-24 md:pb-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
        {/* Big WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-7"
        >
          <div className="bg-primary text-primary-foreground p-10 md:p-14 rounded-sm">
            <p className="text-[10px] tracking-[0.22em] uppercase opacity-80 mb-5">
              En hızlı yol
            </p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-5">
              WhatsApp&apos;tan yaz, hemen cevap verelim.
            </h2>
            <p className="text-sm md:text-base opacity-90 max-w-md mb-10 leading-relaxed">
              Ders bilgisi, yer ayırtma veya merak ettiğin her şey için bize ulaş.
              Genellikle birkaç dakika içinde dönüyoruz.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-background text-foreground px-7 py-4 rounded-full text-sm tracking-wide hover:bg-background/90 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ile yazışmaya başla
            </a>
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:col-span-5 space-y-10"
        >
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-3 flex items-center gap-2">
              <MapPin className="h-3 w-3" /> Adres
            </p>
            <p className="font-serif text-xl text-foreground leading-snug">
              {contactData.address}
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-3 flex items-center gap-2">
              <Phone className="h-3 w-3" /> Telefon & E-posta
            </p>
            <a
              href={`tel:${contactData.phoneIntl}`}
              className="block font-serif text-xl text-foreground hover:text-primary transition-colors"
            >
              {contactData.phone}
            </a>
            <a
              href={`mailto:${contactData.email}`}
              className="flex items-center gap-2 text-base text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" />
              {contactData.email}
            </a>
            <a
              href={contactData.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-base text-muted-foreground hover:text-foreground transition-colors"
            >
              <Instagram className="h-4 w-4" />
              {contactData.instagram.handle}
            </a>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-4 flex items-center gap-2">
              <Clock className="h-3 w-3" /> Çalışma Saatleri
            </p>
            <ul className="space-y-2.5">
              {contactData.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-baseline justify-between border-b border-border/60 pb-2.5 last:border-0"
                >
                  <span className="text-sm text-foreground">{h.day}</span>
                  <span className="font-serif text-base text-muted-foreground">
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="max-w-6xl mx-auto mt-16 md:mt-24"
      >
        <div className="overflow-hidden rounded-sm border border-border">
          <iframe
            title="Nefes Atölyesi konum haritası"
            src="https://www.openstreetmap.org/export/embed.html?bbox=29.06%2C40.96%2C29.07%2C40.97&layer=mapnik"
            className="w-full h-[380px] md:h-[460px] grayscale-[20%]"
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  );
}
