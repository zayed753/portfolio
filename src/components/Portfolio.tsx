"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeroWindow } from "@/components/HeroWindow";
import { InfoSection } from "@/components/InfoSection";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDetail } from "@/components/ProjectDetail";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { projects, type Project } from "@/data/site";
import { scrollToTop } from "@/lib/scroll";

type Section = "work" | "info";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Portfolio() {
  const [section, setSection] = useState<Section>("work");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const onSectionChange = useCallback((next: Section) => {
    setSection(next);
    setActiveProject(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${next}`);
      scrollToTop();
    }
  }, []);

  const onProjectSelect = useCallback((project: Project) => {
    setActiveProject(project);
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `#work/${project.id}`);
    }
  }, []);

  const onProjectClose = useCallback(() => {
    setActiveProject(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "#work");
      scrollToTop();
    }
  }, []);

  useLayoutEffect(() => {
    if (activeProject) {
      scrollToTop();
      const frame = requestAnimationFrame(() => scrollToTop());
      return () => cancelAnimationFrame(frame);
    }
  }, [activeProject?.id]);

  useLayoutEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace("#", "");
      if (raw === "info") {
        setSection("info");
        setActiveProject(null);
        return;
      }
      if (raw === "work" || raw.startsWith("work/")) {
        setSection("work");
        const projectId = raw.startsWith("work/") ? raw.slice("work/".length) : null;
        if (projectId) {
          const project = projects.find((p) => p.id === projectId) ?? null;
          setActiveProject(project);
        } else {
          setActiveProject(null);
        }
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#000000] text-white">
      <SiteHeader section={section} onSectionChange={onSectionChange} />

      <main>
        <AnimatePresence mode="wait" initial={false}>
          {section === "work" ? (
            <AnimatePresence mode="wait" initial={false}>
              {activeProject ? (
                <motion.div
                  key={`project-${activeProject.id}`}
                  id="work"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: easeOut }}
                  className="min-h-[calc(100dvh-5rem)]"
                >
                  <ProjectDetail
                    project={activeProject}
                    onClose={onProjectClose}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="work-list"
                  id="work"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: easeOut }}
                >
                  <HeroWindow />

                  <section className="mx-auto w-full max-w-[min(94vw,950px)] space-y-7 px-5 pb-20 pt-1 sm:space-y-8 sm:px-6 sm:pb-24 sm:pt-2 md:px-8 md:pb-28 md:pt-4">
                    {projects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        onSelect={onProjectSelect}
                      />
                    ))}
                  </section>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <motion.section
              key="info"
              id="info"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="min-h-[calc(100dvh-5rem)]"
            >
              <InfoSection />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}
