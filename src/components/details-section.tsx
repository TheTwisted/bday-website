"use client";

import content from "@/content.json";
import {
  EntranceIcon,
  GoogleMapsIcon,
  NeshanIcon,
} from "@/components/place-icons";
import { useInSection } from "@/components/use-in-section";

function PlaceIcon({ id, className }: { id: string; className?: string }) {
  if (id === "neshan") return <NeshanIcon className={className} />;
  if (id === "google") return <GoogleMapsIcon className={className} />;
  return <EntranceIcon className={className} />;
}

function EntranceArrow({ play }: { play: boolean }) {
  return (
    <svg
      viewBox="0 0 96 128"
      className={`mt-1 h-16 w-12 text-white [filter:drop-shadow(0_0_8px_rgba(255,255,255,0.35))] sm:mt-3 sm:h-32 sm:w-24 lg:pointer-events-none lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 ${play ? "arrow-draw" : ""}`}
      aria-hidden="true"
    >
      <path
        className="arrow-line arrow-shaft"
        d="M36 120 C 18 98, 24 74, 40 56 C 52 42, 54 28, 48 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        pathLength={1}
      />
      <path
        className="arrow-line arrow-head"
        d="M34 32 C 37 22, 41 12, 46 5 C 47 3.6, 48 3, 48 3 M48 3 C 51 10, 55 18, 62 28 C 65 33, 68 36, 70 38"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
      />
    </svg>
  );
}

export function DetailsSection() {
  const { ref, active } = useInSection<HTMLElement>();
  const entrance = content.where.places.find((place) => place.id === "entrance");
  const logos = content.where.places.filter((place) => place.id !== "entrance");

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-dvh w-full min-w-0 snap-start snap-always flex-col bg-black/70 px-5 pt-10 pb-20 sm:px-10 sm:py-16 md:px-16 md:py-20"
    >
      <div
        className={`flex w-full min-w-0 flex-1 flex-col justify-start gap-8 sm:justify-between sm:gap-12 lg:justify-center ${active ? "rise rise-play" : "rise"}`}
      >
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-8 sm:flex-1 sm:gap-14 lg:mb-16 lg:flex-none lg:grid-cols-2 lg:gap-10">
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
                <div className="relative flex flex-col items-center">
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
                  <EntranceArrow play={active} />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-fit max-w-full min-w-0 items-end justify-center gap-3 sm:gap-6 lg:absolute lg:bottom-20 lg:left-1/2 lg:w-max lg:max-w-[calc(100%-8rem)] lg:-translate-x-1/2">
          <h2 className="font-title shrink-0 text-[clamp(2.75rem,9vw,5.5rem)] leading-none text-white">
            {content.theme.label}
          </h2>
          <p className="min-w-0 pb-1 text-[clamp(1.05rem,2.8vw,1.85rem)] leading-snug text-white sm:pb-3">
            {content.theme.line}
          </p>
        </div>
      </div>
    </section>
  );
}
