"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/about.data";

export default function Instructor() {
  const { instructor } = aboutData;
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-muted/40">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="md:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src={instructor.image}
              alt={instructor.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:col-span-7"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-5">
            {instructor.eyebrow}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground mb-2">
            {instructor.name}
          </h2>
          <p className="text-sm tracking-wide text-primary mb-8">
            {instructor.role}
          </p>
          <div className="space-y-4 max-w-lg">
            {instructor.bio.map((p, i) => (
              <p key={i} className="text-base text-muted-foreground leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
