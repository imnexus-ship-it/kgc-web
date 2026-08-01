"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonyCard from "@/components/cards/TestimonyCard";
import { testimonies } from "@/data/testimonies";

export default function TestimoniesSection() {
  const [index, setIndex] = useState(0);
  const testimony = testimonies[index];

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + testimonies.length) % testimonies.length);
  };

  if (!testimony) return null;

  return (
    <section className="bg-primary py-20 text-white sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Testimonies"
          title="Stories of God's Grace"
          light
          align="center"
          className="mx-auto"
        />

        <div className="relative mx-auto mt-12 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimony.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <TestimonyCard testimony={testimony} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimony"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <div className="flex gap-2">
              {testimonies.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Show testimony ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === index ? "bg-secondary" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimony"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
