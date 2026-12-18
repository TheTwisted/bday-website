"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import content from "@/content.json";
import {
  EntranceIcon,
  GoogleMapsIcon,
  NeshanIcon,
} from "@/components/place-icons";

const EASE = [0.22, 1, 0.36, 1] as const;

function PlaceIcon({ id, className }: { id: string; className?: string }) {
  if (id === "neshan") return <NeshanIcon className={className} />;
  if (id === "google") return <GoogleMapsIcon className={className} />;
  return <EntranceIcon className={className} />;
}

function EntranceArrow({
  reduceMotion,
  play,
}: {
  reduceMotion: boolean;
  play: boolean;
}) {
  const hidden = { pathLength: 0, opacity: 0 };
  const shown = { pathLength: 1, opacity: 1 };

  return (
    <svg
      viewBox="0 0 96 128"
      className="mt-1 h-16 w-12 text-white [filter:drop-shadow(0_0_8px_rgba(255,255,255,0.35))] sm:mt-3 sm:h-32 sm:w-24"
      aria-hidden="true"
    >
      <motion.path
        d="M36 120 C 18 98, 24 74, 40 56 C 52 42, 54 28, 48 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={reduceMotion ? false : hidden}
        animate={play ? shown : hidden}
        transition={
          reduceMotion || !play
            ? { duration: 0 }
            : { duration: 1.35, ease: EASE, delay: 0.15 }
        }
      />
      <motion.path
        d="M34 32 C 37 22, 41 12, 46 5 C 47 3.6, 48 3, 48 3 M48 3 C 51 10, 55 18, 62 28 C 65 33, 68 36, 70 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : hidden}
        animate={play ? shown : hidden}
        transition={
          reduceMotion || !play
            ? { duration: 0 }
            : { duration: 0.4, ease: EASE, delay: 1.35 }
        }
      />
    </svg>
  );
}

export function DetailsSection() {
  const reduceMotion = useReducedMotion() === true;
  const sectionRef = useRef<HTMLElement>(null);
  const reachedRef = useRef(false);
  const [reached, setReached] = useState(false);
  const [visit, setVisit] = useState(0);
  const entrance = content.where.places.find((place) => place.id === "entrance");
  const logos = content.where.places.filter((place) => place.id !== "entrance");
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
      className="relative z-10 flex min-h-dvh w-full min-w-0 snap-start snap-always flex-col bg-black/70 px-5 pt-10 pb-20 sm:px-10 sm:py-16 md:px-16 md:py-20"
    >
      <motion.div
        key={visit}
        className="flex w-full min-w-0 flex-1 flex-col justify-start gap-8 sm:justify-between sm:gap-12"
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
        transition={
          reduceMotion || !play ? { duration: 0 } : { duration: 1.1, ease: EASE }
        }
      >
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-8 sm:flex-1 sm:gap-14 lg:grid-cols-2 lg:gap-10">
          <div className="flex min-w-0 flex-col items-start">
            <h2 className="font-title text-[clamp(3.5rem,10vw,7rem)] leading-none text-white">
              {content.when.label}
            </h2>
            <p className="mt-6 w-full min-w-0 text-[clamp(1.2rem,3.4vw,2rem)] leading-snug text-white sm:mt-8">
              {content.when.dates}
            </p>
            <p className="mt-2 w-full min-w-0 text-[clamp(1.75rem,4.5vw,2rem)] leading-[1.15] text-white">
              {content.when.weekdays}
            </p>
            <p className="mt-2 w-full min-w-0 text-[clamp(1.2rem,3.4vw,2rem)] leading-snug text-white">
              {content.when.time}
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-start lg:items-end">
            <h2 className="font-title text-[clamp(3.5rem,10vw,7rem)] leading-none text-white">
              {content.where.label}
            </h2>
            <p className="mt-6 w-full min-w-0 text-[clamp(1.2rem,3.4vw,2rem)] leading-snug text-white sm:mt-8 lg:text-right">
              {content.where.place}
            </p>
            <div className="mt-8 flex max-w-full flex-wrap items-start gap-3">
              {logos.map((place) => {
                const linked = place.href.length > 0;

                return (
                  <a
                    key={place.id}
                    href={linked ? place.href : undefined}
                    target={linked ? "_blank" : undefined}
                    rel={linked ? "noopener noreferrer" : undefined}
                    aria-label={place.label}
                    aria-disabled={linked ? undefined : true}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20"
                  >
                    <PlaceIcon id={place.id} className="h-7 w-7" />
                  </a>
                );
              })}
              {entrance ? (
                <div className="flex flex-col items-center">
                  <a
                    href={entrance.href.length > 0 ? entrance.href : undefined}
                    target={entrance.href.length > 0 ? "_blank" : undefined}
                    rel={entrance.href.length > 0 ? "noopener noreferrer" : undefined}
                    aria-disabled={entrance.href.length > 0 ? undefined : true}
                    className="flex h-14 items-center justify-center gap-2 rounded-full bg-white px-5 text-[0.7rem] md:text-base text-black transition hover:bg-white/85"
                  >
                    <EntranceIcon className="h-5 w-5 shrink-0" />
                    <span>{entrance.label}</span>
                  </a>
                  <EntranceArrow reduceMotion={reduceMotion} play={play} />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-fit max-w-full min-w-0 items-end justify-center gap-3 sm:gap-6">
          <h2 className="font-title shrink-0 text-[clamp(2.75rem,9vw,5.5rem)] leading-none text-white">
            {content.theme.label}
          </h2>
          <p className="min-w-0 pb-1 text-[clamp(1.05rem,2.8vw,1.85rem)] leading-snug text-white sm:pb-3">
            {content.theme.line}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
