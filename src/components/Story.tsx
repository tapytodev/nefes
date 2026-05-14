"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about.data";

export default function Story() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-foreground mb-10">
          {aboutData.story.title}
        </h2>
        <div className="space-y-5">
          {aboutData.story.paragraphs.map((p, i) => (
            <p key={i} className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
