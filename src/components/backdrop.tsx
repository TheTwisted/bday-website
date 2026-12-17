"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import content from "@/content.json";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Backdrop() {
  const reduceMotion = useReducedMotion() === true;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: 2.2, ease: EASE }
        }
      >
        <Image
          src="/background.png"
          alt={content.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] lg:origin-center lg:scale-[0.7] lg:object-contain lg:object-center"
        />
      </motion.div>
    </div>
  );
}
