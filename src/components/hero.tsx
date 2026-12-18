"use client";

import { useEffect, useRef, useState } from "react";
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
  const sectionRef = useRef<HTMLElement>(null);
  const reachedRef = useRef(false);
  const [reached, setReached] = useState(false);
  const [visit, setVisit] = useState(0);
  const play = reduceMotion || reached;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduceMotion) return;

    const check = () => {
      const top = section.getBoundingClientRect().top;
      const aligned = Math.abs(top) <= 12;
      const away = Math.abs(top) >= window.innerHeight - 24;

      if (aligned && !reachedRef.current) {
        reachedRef.current = true;
        setReached(true);
        setVisit((value) => value + 1);
      } else if (away && reachedRef.current) {
        reachedRef.current = false;
        setReached(false);
      }
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("scrollend", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("scrollend", check);
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 flex h-dvh w-full min-w-0 snap-start snap-always flex-col justify-end overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />

      <div
        key={visit}
        className="relative z-10 flex w-full min-w-0 flex-col items-start px-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-14 md:px-16 md:pb-20"
      >
        <motion.h1
          className="font-hand w-full min-w-0 text-[clamp(3.15rem,8vw,6.5rem)] leading-[1.05] text-white [text-shadow:0_10px_40px_rgba(0,0,0,0.55)]"
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={play ? rise(0.4, reduceMotion) : { duration: 0 }}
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
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
          transition={play ? rise(0.75, reduceMotion) : { duration: 0 }}
        >
          {content.hero.age}
        </motion.p>
      </div>
    </section>
  );
}
