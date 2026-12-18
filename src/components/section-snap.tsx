"use client";

import { useEffect } from "react";

const WHEEL_THRESHOLD = 8;
const SWIPE_THRESHOLD = 20;
const LOCK_MS = 900;

function sections(): HTMLElement[] {
  return [...document.querySelectorAll("section")];
}

function currentIndex(list: HTMLElement[]): number {
  const y = window.scrollY;
  let index = 0;

  for (let i = 0; i < list.length; i++) {
    if (list[i].offsetTop <= y + 8) index = i;
  }

  return index;
}

function destination(direction: number): number | null {
  const list = sections();
  if (list.length === 0) return null;

  const index = currentIndex(list);
  const section = list[index];
  const y = window.scrollY;
  const atTop = y <= section.offsetTop + 8;
  const atBottom =
    y + window.innerHeight >= section.offsetTop + section.offsetHeight - 8;

  if (direction > 0 && atBottom && index < list.length - 1) {
    return list[index + 1].offsetTop;
  }

  if (direction < 0 && atTop && index > 0) {
    return list[index - 1].offsetTop;
  }

  return null;
}

function scrollToSection(top: number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

export function SectionSnap() {
  useEffect(() => {
    let lockedUntil = 0;
    let touchStartY = 0;
    let touchDecided = false;
    let touchTarget: number | null = null;

    const go = (top: number) => {
      const now = performance.now();
      if (now < lockedUntil) return;

      lockedUntil = now + LOCK_MS;
      scrollToSection(top);
    };

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      if (performance.now() < lockedUntil) {
        event.preventDefault();
        return;
      }
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;

      const top = destination(event.deltaY);
      if (top === null) return;

      event.preventDefault();
      go(top);
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
      touchDecided = false;
      touchTarget = null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY;
      if (y === undefined) return;

      const delta = touchStartY - y;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      if (performance.now() < lockedUntil) {
        event.preventDefault();
        return;
      }
      if (!touchDecided) {
        touchTarget = destination(delta);
        touchDecided = true;
      }
      if (touchTarget !== null) event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      const y = event.changedTouches[0]?.clientY;
      if (y === undefined || touchTarget === null) return;
      if (Math.abs(touchStartY - y) < SWIPE_THRESHOLD) return;
      go(touchTarget);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return null;
}
