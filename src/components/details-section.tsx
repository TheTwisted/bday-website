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
      viewBox="0 0 48 72"
      className="mt-2 h-16 w-12 text-white"
      aria-hidden="true"
    >
      <motion.path
        d="M16 64 C 8 48, 10 34, 22 24 C 30 18, 26 16, 24 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        initial={reduceMotion ? false : hidden}
        animate={play ? shown : hidden}
        transition={
          reduceMotion || !play
            ? { duration: 0 }
            : { duration: 1.15, ease: EASE, delay: 0.25 }
        }
      />
      <motion.path
        d="M15 22 C 18 12, 21 6, 24 2 M24 2 C 28 10, 32 16, 35 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : hidden}
        animate={play ? shown : hidden}
        transition={
          reduceMotion || !play
            ? { duration: 0 }
            : { duration: 0.45, ease: EASE, delay: 1.15 }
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
      className="relative z-10 flex min-h-dvh w-full min-w-0 snap-start snap-always items-center bg-black/70 px-5 py-20 sm:px-10 md:px-16"
    >
      <motion.div
        key={visit}
        className="grid w-full min-w-0 grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-10"
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
        transition={
          reduceMotion || !play ? { duration: 0 } : { duration: 1.1, ease: EASE }
        }
      >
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
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-white px-5 text-base text-black transition hover:bg-white/85"
                >
                  <EntranceIcon className="h-5 w-5 shrink-0" />
                  <span>{entrance.label}</span>
                </a>
                <EntranceArrow reduceMotion={reduceMotion} play={play} />
              </div>
            ) : null}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
