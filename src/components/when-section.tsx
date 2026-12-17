"use client";

import { motion, useReducedMotion } from "framer-motion";
import content from "@/content.json";

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhenSection() {
  const reduceMotion = useReducedMotion() === true;

  return (
    <section className="relative z-10 flex min-h-dvh w-full min-w-0 items-center bg-black/70 px-5 py-20 sm:px-10 md:px-16">
      <motion.div
        className="flex w-full min-w-0 max-w-3xl flex-col items-start"
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: 1.1, ease: EASE }
        }
      >
        <h2 className="font-title text-[clamp(3.5rem,10vw,7rem)] leading-none text-white">
          {content.when.label}
        </h2>
        <p className="mt-6 w-full min-w-0 text-[clamp(1.2rem,4.2vw,2.75rem)] leading-snug text-white sm:mt-8">
          {content.when.dates}
        </p>
        <p className="mt-2 w-full min-w-0 text-[clamp(2rem,6vw,2rem)] leading-[1.15] text-white">
          {content.when.weekdays}
        </p>
        <p className="mt-8 w-full min-w-0 max-w-xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">
          {content.when.description}
        </p>
      </motion.div>
    </section>
  );
}
