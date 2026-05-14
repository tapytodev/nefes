"use client";

import { motion } from "framer-motion";
import {
  Mountain,
  Waves,
  Moon,
  Sun,
  Wind,
  User,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { servicesData } from "@/data/services.data";

const iconMap: Record<string, LucideIcon> = {
  Mountain,
  Waves,
  Moon,
  Sun,
  Wind,
  User,
  Heart,
};

export default function Services() {
  return (
    <section id="hizmetler" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-16 md:mb-20">
          <div className="md:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-5">
              {servicesData.eyebrow}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight text-foreground">
              {servicesData.title}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {servicesData.description}
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {servicesData.items.map((item, i) => {
            const Icon = iconMap[item.icon] || Mountain;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="bg-background p-8 md:p-10 group"
              >
                <Icon
                  className="h-6 w-6 text-primary mb-8"
                  strokeWidth={1.4}
                />
                <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
