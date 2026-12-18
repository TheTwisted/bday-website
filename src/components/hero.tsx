"use client";

import content from "@/content.json";
import { useInSection } from "@/components/use-in-section";

export function Hero() {
  const { ref, active } = useInSection<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative z-10 flex h-dvh w-full min-w-0 snap-start snap-always flex-col justify-end overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />

      <div className="relative z-10 flex w-full min-w-0 flex-col items-start px-5 pb-[max(6.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-14 md:px-16 md:pb-20">
        <h1
          className={`font-hand rise w-full min-w-0 text-[clamp(1.7rem,5.6vw,4.6rem)] leading-[1.05] text-white [text-shadow:0_10px_40px_rgba(0,0,0,0.55)] ${active ? "rise-play rise-wait" : ""}`}
        >
          <span className="flex flex-wrap items-baseline gap-x-3">
            <span>{content.hero.before}</span>
            <span className="inline-flex items-baseline">
              <span className="font-title text-[clamp(3rem,10vw,8rem)] leading-none [text-shadow:0_16px_50px_rgba(0,0,0,0.45)]">
                {content.hero.age}
              </span>
              <span>{content.hero.ordinal}</span>
            </span>
          </span>
          <span className="mt-1 block">{content.hero.secondLine}</span>
        </h1>
      </div>
    </section>
  );
}
