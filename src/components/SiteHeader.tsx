"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ContactLinks } from "@/components/ContactLinks";
import { site } from "@/data/site";

type Section = "work" | "info";

function NavPill({
  section,
  onSectionChange,
}: {
  section: Section;
  onSectionChange: (s: Section) => void;
}) {
  return (
    <nav aria-label="Primary">
      <div
        className="rounded-full border border-white/[0.045] bg-[rgba(22,22,22,0.58)] p-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_16px_40px_-22px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
        style={{ WebkitBackdropFilter: "blur(22px)" }}
      >
        <div className="relative flex items-stretch rounded-full bg-[rgba(14,14,14,0.35)]">
          <motion.div
            className="pointer-events-none absolute inset-y-[3px] z-0 rounded-full bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            initial={false}
            style={{ width: "calc(50% - 6px)" }}
            animate={{ left: section === "work" ? 3 : "calc(50% + 3px)" }}
            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
          />
          <motion.div
            className="pointer-events-none absolute -top-[5px] z-[3] h-[2px] w-9 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.45),0_0_28px_6px_rgba(255,255,255,0.12)]"
            initial={false}
            animate={{
              left: section === "work" ? "calc(25% - 18px)" : "calc(75% - 18px)",
            }}
            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
          />
          {(["work", "info"] as const).map((key) => {
            const active = section === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSectionChange(key)}
                className={`relative z-[1] min-w-[72px] rounded-full px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 sm:min-w-[84px] sm:px-5 sm:text-[14px] ${
                  active ? "text-white" : "text-[#9a9a9a] hover:text-[#d8d8d8]"
                }`}
              >
                {key === "work" ? "Work" : "Info"}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export function SiteHeader({
  section,
  onSectionChange,
}: {
  section: Section;
  onSectionChange: (s: Section) => void;
}) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto relative w-full px-4 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-7 lg:px-14 lg:pt-8">
        <div className="flex items-start justify-between gap-4 md:min-h-[44px]">
          <Link
            href="#work"
            className="min-w-0 shrink-0 text-left transition-opacity hover:opacity-90"
            onClick={() => onSectionChange("work")}
          >
            <div className="truncate text-[17px] font-semibold tracking-[-0.01em] text-white sm:text-[18px]">
              {site.name}
            </div>
            <div className="mt-0.5 truncate text-[13px] font-normal text-[#a1a1a1] sm:text-[14px]">
              {site.role}
            </div>
          </Link>

          <div className="pointer-events-none absolute left-1/2 top-5 z-10 hidden -translate-x-1/2 sm:top-6 md:top-7 lg:block">
            <div className="pointer-events-auto">
              <NavPill section={section} onSectionChange={onSectionChange} />
            </div>
          </div>

          <div className="hidden shrink-0 lg:block">
            <ContactLinks layout="inline" className="justify-end" />
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-4 md:hidden">
          <NavPill section={section} onSectionChange={onSectionChange} />
          <ContactLinks layout="inline" className="justify-center" />
        </div>
        <div className="mt-4 hidden justify-center md:flex lg:hidden">
          <NavPill section={section} onSectionChange={onSectionChange} />
        </div>
      </div>
    </header>
  );
}
