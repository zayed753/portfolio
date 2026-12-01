"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/site";

const easeOut = [0.22, 1, 0.36, 1] as const;

function remote(src: string) {
  return src.startsWith("http://") || src.startsWith("https://");
}

/** Project mockups always use a flat dark chrome strip — silver lives on the
 *  HeroWindow only (the “first card” in the Work flow). */
function MockupChromeBar() {
  return (
    <div className="flex h-8 items-center gap-1.5 border-b border-[#282828] bg-[#161616] px-2.5 sm:h-9 sm:gap-2 sm:px-3">
      <span className="size-2 shrink-0 rounded-full bg-[#ff5f57] sm:size-2.5" />
      <span className="size-2 shrink-0 rounded-full bg-[#febc2e] sm:size-2.5" />
      <span className="size-2 shrink-0 rounded-full bg-[#28c840] sm:size-2.5" />
    </div>
  );
}

export function ProjectCard({
  project,
  index = 0,
  onSelect,
}: {
  project: Project;
  index?: number;
  onSelect: (project: Project) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.62,
        ease: easeOut,
        delay: Math.min(index * 0.06, 0.24),
      }}
      whileHover={{ scale: 1.012, y: -4 }}
      className="group relative will-change-transform"
    >
      <div
        className="absolute -inset-px rounded-[22px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:rounded-[24px] md:rounded-[26px]"
        style={{
          background:
            "linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 42%, rgba(255,255,255,0.08) 100%)",
        }}
        aria-hidden
      />
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group relative block w-full cursor-pointer rounded-[20px] border border-white/[0.22] bg-[#040404] p-[7px] text-left shadow-[0_28px_80px_-44px_rgba(0,0,0,0.9)] transition-[box-shadow,transform] duration-500 ease-out hover:shadow-[0_24px_80px_-40px_rgba(0,0,0,0.78)] sm:rounded-[22px] md:rounded-[24px]"
      >
        <div className="relative overflow-hidden rounded-[13px] bg-[#121212] p-[13px] transition-colors duration-500 group-hover:bg-[#151515] sm:rounded-[15px] sm:p-[17px] md:rounded-[17px] md:p-[21px]">
          <div className="pointer-events-none absolute inset-0 z-50 rounded-[inherit] border border-white/[0.15] transition-colors duration-500 group-hover:border-white/[0.22]" />
          <div
            className="pointer-events-none absolute inset-x-6 top-0 h-14 rounded-[100%] bg-[radial-gradient(55%_100%_at_50%_0%,rgba(255,255,255,0.09),transparent_72%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:inset-x-8"
            aria-hidden
          />

          <div className="relative z-[1] mb-4 flex items-start justify-between gap-4 sm:mb-5 md:mb-6">
            <div className="min-w-0">
              <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[22px] md:text-[24px]">
                {project.title}
              </h2>
              <p className="mt-1.5 max-w-[34rem] text-[13px] leading-relaxed text-[#a1a1a1] sm:text-[14px] md:text-[15px]">
                {project.subtitle}
              </p>
            </div>
            <span
              className="mt-0.5 inline-block shrink-0 text-lg text-white transition-transform duration-300 ease-out will-change-transform group-hover:translate-x-1.5 sm:text-xl"
              aria-hidden
            >
              →
            </span>
          </div>

          {project.textOnly || !project.image ? (
            <div className="relative z-[1] rounded-[12px] border border-dashed border-white/[0.14] bg-[#0a0a0a] px-6 py-8 sm:rounded-[13px] sm:px-8 md:rounded-[14px] md:py-9">
              {project.tags && project.tags.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium tracking-wide text-[#c4c4c4] sm:text-[13px]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : (
            <div className="relative z-[1] mx-auto w-full max-w-[min(100%,820px)] overflow-hidden rounded-[12px] border border-white/[0.18] bg-[#080808] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.55)] sm:rounded-[13px] md:rounded-[14px]">
              <MockupChromeBar />
              <div className="relative h-[min(44vh,338px)] w-full bg-[#060606] sm:h-[min(47vh,372px)] md:h-[min(51vh,399px)]">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  className="object-contain object-center transition-[filter] duration-700 ease-out group-hover:brightness-[1.04]"
                  sizes="(max-width: 768px) 94vw, 820px"
                  priority={index === 0}
                  unoptimized={!remote(project.image)}
                />
              </div>
            </div>
          )}
        </div>
      </button>
    </motion.article>
  );
}
