"use client";

import { useEffect, useRef, useState } from "react";

export function useInSection<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const activeRef = useRef(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    let frame = 0;

    const check = () => {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const aligned = Math.abs(top) <= 12;
      const away = Math.abs(top) >= window.innerHeight - 24;

      if (aligned && !activeRef.current) {
        activeRef.current = true;
        setActive(true);
      } else if (away && activeRef.current) {
        activeRef.current = false;
        setActive(false);
      }
    };

    const onScroll = () => {
      if (frame !== 0) return;
      frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", check);
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", check);
    };
  }, []);

  return { ref, active };
}
