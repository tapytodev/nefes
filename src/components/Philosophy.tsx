"use client";

import { motion } from "framer-motion";
import { philosophyData } from "@/data/philosophy.data";

export default function Philosophy() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-muted/40">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
            {philosophyData.eyebrow}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl leading-tight tracking-tight text-foreground mb-10">
            {philosophyData.title}
          </h2>
          <div className="space-y-5 max-w-2xl">
            {philosophyData.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-base md:text-lg text-muted-foreground leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
