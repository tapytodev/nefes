"use client";

import { motion } from "framer-motion";
import { scheduleData } from "@/data/schedule.data";

export default function Schedule() {
  return (
    <section id="program" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 md:mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-5">
            {scheduleData.eyebrow}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight text-foreground mb-6">
            {scheduleData.title}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {scheduleData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {scheduleData.days.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="bg-background p-6 md:p-7 min-h-[180px]"
            >
              <div className="text-[10px] tracking-[0.2em] uppercase text-primary mb-5">
                {day.day}
              </div>
              <ul className="space-y-3.5">
                {day.classes.map((c, idx) => (
                  <li key={idx} className="border-t border-border/60 pt-3 first:border-t-0 first:pt-0">
                    <div className="font-serif text-base text-foreground">
                      {c.time}
                    </div>
                    <div className="text-sm text-foreground/80 mt-0.5">
                      {c.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {c.duration}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
