"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import content from "@/content.json";

const EASE = [0.22, 1, 0.36, 1] as const;

function rise(delay: number, reduceMotion: boolean): Transition {
  if (reduceMotion) {
    return { duration: 0 };
  }

  return { duration: 1.2, delay, ease: EASE };
}

export function Hero() {
  const reduceMotion = useReducedMotion() === true;

  return (
    <section className="relative isolate flex h-dvh w-full min-w-0 flex-col justify-end overflow-hidden bg-black">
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

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent" />

      <div className="relative z-10 flex w-full min-w-0 flex-col items-start px-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-14 md:px-16 md:pb-20">
        <motion.h1
          className="font-hand w-full min-w-0 text-[clamp(3.15rem,8vw,6.5rem)] leading-[1.05] text-white [text-shadow:0_10px_40px_rgba(0,0,0,0.55)]"
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={rise(0.4, reduceMotion)}
        >
          {content.hero.titleLines.map((line, index) => (
            <span key={line} className="block sm:inline">
              {line}
              {index < content.hero.titleLines.length - 1 ? " " : null}
            </span>
          ))}
        </motion.h1>
        <motion.p
          className="font-title mt-1 pb-2 text-[clamp(4.5rem,16vw,10rem)] leading-[1.15] text-white [text-shadow:0_16px_50px_rgba(0,0,0,0.45)]"
          initial={reduceMotion ? false : { opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={rise(0.75, reduceMotion)}
        >
          {content.hero.age}
        </motion.p>
      </div>
    </section>
  );
}
