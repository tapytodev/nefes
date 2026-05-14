"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import { heroData } from "@/data/hero.data";
import { whatsappHref } from "@/data/contact.data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end md:items-center pt-32 pb-16 md:pt-24 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-6 lg:col-span-5 order-2 md:order-1"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
            {heroData.eyebrow}
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-tight text-foreground">
            {heroData.title}
            <br />
            <span className="italic text-primary">{heroData.titleAccent}</span>
          </h1>

          <p className="mt-8 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
            {heroData.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-foreground text-background px-6 py-3.5 rounded-full text-sm tracking-wide hover:bg-foreground/85 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {heroData.cta}
            </a>
            <a
              href={heroData.secondaryHref}
              className="inline-flex items-center gap-2 text-sm tracking-wide text-foreground/80 hover:text-foreground transition-colors py-3.5"
            >
              {heroData.secondaryCta}
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-border grid grid-cols-3 gap-6 max-w-md">
            {heroData.meta.map((m) => (
              <div key={m.label}>
                <div className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-1.5">
                  {m.label}
                </div>
                <div className="font-serif text-lg text-foreground">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 }}
          className="md:col-span-6 lg:col-span-7 order-1 md:order-2 relative"
        >
          <div className="relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src={heroData.image}
              alt={heroData.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
