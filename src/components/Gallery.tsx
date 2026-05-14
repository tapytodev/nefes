"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/about.data";

export default function Gallery() {
  const { gallery } = aboutData;
  return (
    <section className="py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-5">
            {gallery.eyebrow}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground">
            {gallery.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {gallery.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`relative overflow-hidden rounded-sm ${
                i % 5 === 0 ? "aspect-[3/4]" : i % 4 === 0 ? "aspect-square" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
