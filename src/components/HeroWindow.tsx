"use client";

import { motion } from "framer-motion";
import { ContactLinks } from "@/components/ContactLinks";
import { site } from "@/data/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: easeOut },
  },
};

/**
 * Single tree, no client-only branches — animates `y` and `color` on the SVG
 * itself so SSR/CSR markup matches (no React hydration mismatch).
 */
function ScrollChevron() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes custom-chevron-bob {
          0%, 100% { transform: translateY(-6px); color: rgba(255, 255, 255, 0.34); }
          50% { transform: translateY(14px); color: rgba(255, 255, 255, 0.98); }
        }
      `}} />
      <div 
        className="text-white"
        style={{ animation: 'custom-chevron-bob 2.4s ease-in-out infinite' }}
      >
        <svg
          aria-hidden
          viewBox="0 0 32 56"
          className="block h-[52px] w-8 sm:h-[58px] sm:w-9 md:h-14 md:w-10"
          fill="none"
        >
          <path
            d="M16 6v34"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M8 34l8 10 8-10"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}

export function HeroWindow() {
  return (
    <section className="relative mx-auto w-full max-w-[min(94vw,950px)] overflow-x-clip px-5 pt-[108px] sm:px-6 sm:pt-[112px] md:px-8 md:pt-[104px]">
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: easeOut }}
        className="relative z-[1] mt-10 sm:mt-11 md:mt-14"
      >
        <div className="relative">
          {/* Explicit physical wrappers for the double rim to ensure the gap
              and inner border are never covered by child backgrounds (like the chrome tab).
              Outer wrapper: border + dark gap (via padding).
              Inner wrapper: content + inner light border overlay.
              Adding z-0 to the outer wrapper ensures it creates a stacking context,
              so the z-10 bottom fade overlay covers BOTH borders perfectly evenly. */}
          <div className="relative z-0 rounded-[20px] border border-white/[0.22] border-b-transparent bg-[#040404] p-[7px] pb-0 shadow-[0_32px_90px_-48px_rgba(0,0,0,0.92)] sm:rounded-[22px] md:rounded-[24px]">
            <div className="relative overflow-hidden rounded-[13px] bg-[#101010] sm:rounded-[15px] md:rounded-[17px]">
              {/* Inner light border overlay (sits over chrome tab and content). */}
              <div className="pointer-events-none absolute inset-0 z-50 rounded-[inherit] border border-white/[0.18] border-b-transparent" />

              <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-px bg-gradient-to-r from-transparent via-white/28 to-transparent" />
            <div
              className="pointer-events-none absolute inset-x-12 top-0 z-[6] h-16 rounded-[100%] bg-[radial-gradient(55%_100%_at_50%_0%,rgba(255,255,255,0.12),transparent_75%)] opacity-75"
              aria-hidden
            />

            <div
              className="relative z-[2] flex items-center justify-between overflow-hidden border-b border-[#0e0e0e] px-3.5 py-1.5 sm:px-4 sm:py-2"
              style={{
                background:
                  "radial-gradient(ellipse 70% 240% at 50% 50%, #fafbfd 0%, #e2e5ea 14%, #b6bbc3 30%, #7c8088 50%, #3d4047 74%, #1c1d20 92%, #0f0f10 100%)",
              }}
            >
              <div className="relative z-[1] flex items-center gap-1.5 sm:gap-2">
                <span className="size-2.5 shrink-0 rounded-full bg-[#ff5f57] shadow-[0_0_5px_1px_rgba(255,95,87,0.55),inset_0_0_2px_rgba(0,0,0,0.25)] sm:size-3" />
                <span className="size-2.5 shrink-0 rounded-full bg-[#febc2e] shadow-[0_0_5px_1px_rgba(254,188,46,0.5),inset_0_0_2px_rgba(0,0,0,0.25)] sm:size-3" />
                <span className="size-2.5 shrink-0 rounded-full bg-[#28c840] shadow-[0_0_5px_1px_rgba(40,200,64,0.55),inset_0_0_2px_rgba(0,0,0,0.25)] sm:size-3" />
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="relative z-[1] grid size-6 place-items-center rounded-md text-black/65 transition-colors hover:bg-black/10 hover:text-black sm:size-7"
                aria-label="Expand"
              >
                <span className="text-[15px] font-light leading-none sm:text-[17px]">+</span>
              </motion.button>
            </div>

            <motion.div
              className="relative z-[8] flex min-h-[min(55svh,429px)] flex-col px-4 pb-28 pt-6 sm:min-h-[min(51svh,468px)] sm:px-6 sm:pb-32 sm:pt-7 md:min-h-[min(47svh,507px)] md:px-8 md:pb-36 md:pt-8"
              variants={container}
              initial="hidden"
              animate="show"
            >
              <motion.h1
                variants={item}
                className="hero-glow-text relative z-[20] max-w-[min(100%,52rem)] text-left"
              >
                <span className="hero-title-line1 block text-[clamp(2.1rem,5.8vw,3.85rem)] font-semibold leading-[1.05] tracking-[-0.038em]">
                  {site.heroLine1}
                </span>
                <span className="mt-1.5 block text-[clamp(2.1rem,5.8vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.036em] sm:mt-2 text-white">
                  <span className="hero-line2-sans">{site.heroLine2Sans}</span>
                  <span className="hero-stories-ref font-serif italic tracking-[-0.025em]">
                    {site.heroLine2Serif}
                  </span>
                </span>
              </motion.h1>

              <motion.div
                variants={item}
                className="relative z-[20] mt-auto flex w-full flex-col items-stretch gap-5 pb-2 pt-14 sm:items-end sm:pt-16 md:pt-[4.5rem]"
              >
                <div className="text-left sm:ml-auto sm:max-w-[26rem] sm:text-right">
                  <p className="text-[13px] leading-snug text-white sm:text-[14px] md:text-[15px]">
                    {site.bioPrimary}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug text-[#9a9a9a] sm:text-[14px] md:text-[15px]">
                    {site.bioSecondary}
                  </p>
                </div>
                <ContactLinks className="sm:justify-end" />
              </motion.div>
            </motion.div>
          </div>
        </div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-[#000000] from-[6%] via-[#000000]/90 via-[38%] to-transparent sm:h-52 md:h-56"
          />
          <div
            className="pointer-events-none absolute bottom-5 left-1/2 z-[30] flex -translate-x-1/2 justify-center sm:bottom-6 md:bottom-8"
            aria-hidden
          >
            <ScrollChevron />
          </div>
        </div>
      </motion.div>

      <div className="h-5 sm:h-6 md:h-7" aria-hidden />
    </section>
  );
}
