"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import content from "@/content.json";

const EASE = [0.22, 1, 0.36, 1] as const;

function largeViewportHeight(): number {
  const probe = document.createElement("div");
  probe.style.position = "fixed";
  probe.style.height = "100lvh";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  document.body.appendChild(probe);
  const height = probe.offsetHeight;
  probe.remove();
  return height || window.innerHeight;
}

export function Backdrop() {
  const reduceMotion = useReducedMotion() === true;
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    let width = window.innerWidth;

    const lock = () => {
      width = window.innerWidth;
      setHeight(largeViewportHeight());
    };

    const onResize = () => {
      if (window.innerWidth === width) return;
      lock();
    };

    lock();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", lock);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", lock);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-0 w-full overflow-hidden bg-black"
      style={{ height: height ?? "100lvh" }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: 2.2, ease: EASE }
        }
      >
        <Image
          src="/background.jpg"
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
