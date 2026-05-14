"use client";

import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="pt-40 pb-16 md:pt-48 md:pb-24 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl mx-auto"
      >
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
          {eyebrow}
        </p>
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-tight text-foreground max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-8 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            {description}
          </p>
        )}
      </motion.div>
    </section>
  );
}
