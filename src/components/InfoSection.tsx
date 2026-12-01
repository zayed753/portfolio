"use client";

import { motion } from "framer-motion";
import { experienceRows, site } from "@/data/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function InfoSection() {
  const { info } = site;

  return (
    <div className="px-5 pb-28 pt-[112px] sm:px-6 sm:pt-[118px] md:px-8 md:pt-[120px]">
      <div className="mx-auto w-full max-w-[min(94vw,950px)]">
        <div className="border-b border-white/[0.08] pb-16 md:pb-20">
          <p className="flex items-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a]">
            <span className="section-eyebrow-dot-wrap mr-1" aria-hidden>
              <span className="section-eyebrow-dot-bloom" />
              <span className="section-eyebrow-dot-core" />
            </span>
            {info.kicker}
          </p>

          <h1 className="mt-6 max-w-[52rem] text-[clamp(1.85rem,4.8vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-white">
            {info.headlineSans}
            <span className="info-headline-accent font-serif italic tracking-[-0.02em]">
              {info.headlineAccent}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="mt-8 max-w-[42rem] space-y-4 text-[15px] leading-relaxed text-[#a1a1a1] sm:text-[16px]"
          >
            {info.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </div>

        <div className="pb-16 pt-16 md:pb-20 md:pt-20">
          <p className="flex items-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a]">
            <span className="section-eyebrow-dot-wrap mr-1" aria-hidden>
              <span className="section-eyebrow-dot-bloom" />
              <span className="section-eyebrow-dot-core" />
            </span>
            {info.skillsEyebrow}
          </p>

          <ul className="mt-10 space-y-16 md:mt-12 md:space-y-[4.5rem]">
            {experienceRows.map((row) => (
              <li
                key={row.category}
                className="grid grid-cols-1 gap-6 border-b border-white/[0.05] pb-16 last:border-b-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-12 md:gap-x-16 md:pb-[4.5rem]"
              >
                <div className="text-[clamp(1.75rem,4vw,2.35rem)] font-semibold tracking-[-0.03em] text-white md:max-w-[12ch]">
                  {row.category}
                </div>
                <div>
                  <p className="text-[17px] font-semibold tracking-[-0.01em] text-white sm:text-[18px]">
                    {row.skillsLine}
                  </p>
                  <p className="mt-4 max-w-[40rem] text-[15px] leading-relaxed text-[#a1a1a1] sm:text-[16px]">
                    {row.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}