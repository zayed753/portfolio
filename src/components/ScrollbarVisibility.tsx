"use client";

import { useEffect } from "react";

const RAIL_PX = 26;
const HIDE_MS = 1300;

/**
 * Shows native scrollbar thumb only while scrolling or when the pointer
 * is in the right-edge “rail” zone (transparent track).
 */
export function ScrollbarVisibility() {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let inRail = false;

    const show = () => {
      root.setAttribute("data-scrollbar-visible", "true");
      body.setAttribute("data-scrollbar-visible", "true");
    };

    const clear = () => {
      root.removeAttribute("data-scrollbar-visible");
      body.removeAttribute("data-scrollbar-visible");
    };

    const scheduleHide = () => {
      if (inRail) return;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!inRail) clear();
      }, HIDE_MS);
    };

    const onScroll = () => {
      show();
      scheduleHide();
    };

    const onMove = (e: MouseEvent) => {
      const next = e.clientX > window.innerWidth - RAIL_PX;
      if (next) {
        inRail = true;
        clearTimeout(hideTimer);
        show();
        return;
      }
      if (inRail) {
        inRail = false;
        scheduleHide();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      clearTimeout(hideTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("mousemove", onMove);
      clear();
    };
  }, []);

  return null;
}
