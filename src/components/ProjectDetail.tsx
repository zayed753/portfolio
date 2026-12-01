"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/site";
import { ExternalLinkIcon } from "@/components/icons";

const easeOut = [0.22, 1, 0.36, 1] as const;

function remote(src: string) {
  return src.startsWith("http://") || src.startsWith("https://");
}

function DetailPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#111111] sm:rounded-[22px] md:rounded-[24px]">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain object-center"
        sizes="(max-width: 768px) 94vw, 45vw"
        unoptimized={!remote(src)}
      />
    </div>
  );
}

export function ProjectDetail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const hasDestination = project.href && project.href !== "#";

  return (
    <section
      id="project-detail"
      className="px-5 pb-28 pt-[112px] sm:px-6 sm:pt-[118px] md:px-8 md:pt-[120px]"
    >
      <div className="mx-auto w-full max-w-[min(94vw,950px)]">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4 sm:mb-10 md:mb-12">
          <div className="min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-[#888888] transition-colors hover:text-white sm:text-[14px]"
            >
              <span aria-hidden>←</span>
              Back to projects
            </button>
            <h2 className="text-[clamp(1.5rem,4vw,2.1rem)] font-semibold tracking-[-0.03em] text-white">
              {project.title}
            </h2>
            <p className="mt-2 max-w-[40rem] text-[14px] leading-relaxed text-[#a1a1a1] sm:text-[15px]">
              {project.subtitle}
            </p>
          </div>

          {hasDestination && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/[0.18] bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-white transition-[background-color,opacity] hover:bg-white/[0.08] hover:opacity-90 sm:text-[14px]"
            >
              View live project
              <ExternalLinkIcon className="ml-0.5 inline-block size-3.5 shrink-0 translate-y-px opacity-90" />
            </a>
          )}
        </div>

        <div className="space-y-14 md:space-y-20">
          {project.detailRows.map((row, i) => {
            const textBlock = (
              <p className="text-[15px] leading-relaxed text-[#a1a1a1] sm:text-[16px] md:max-w-[34rem]">
                {row.text}
              </p>
            );

            const withImage = Boolean(row.image);

            if (!withImage) {
              return (
                <motion.div
                  key={`${project.id}-row-${i}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: easeOut }}
                  className="max-w-[42rem] rounded-[16px] border border-white/[0.1] bg-[#0a0a0a] px-6 py-8 sm:px-8"
                >
                  {textBlock}
                </motion.div>
              );
            }

            if (row.layout === "imageLeftTextRight") {
              return (
                <motion.div
                  key={`${project.id}-row-${i}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: easeOut }}
                  className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-x-12"
                >
                  <DetailPhoto src={row.image!} alt={row.alt} />
                  <div className="md:pl-2">{textBlock}</div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={`${project.id}-row-${i}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: easeOut }}
                className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-x-12"
              >
                <div className="md:order-1 md:pr-2">{textBlock}</div>
                <div className="md:order-2">
                  <DetailPhoto src={row.image!} alt={row.alt} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
