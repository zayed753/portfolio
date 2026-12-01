import { ContactLinks } from "@/components/ContactLinks";
import { site } from "@/data/site";

export function SiteFooter() {
  const year = site.footer.copyrightYear;

  return (
    <footer className="border-t border-white/[0.06] bg-[#050505] px-5 py-12 sm:px-6 md:px-8 md:py-14">
      <div className="mx-auto w-full max-w-[min(94vw,950px)]">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 md:grid-cols-[1fr_1fr] md:items-start">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888]">
              Main
            </div>
            <ul className="mt-4 space-y-3 text-[17px] font-medium text-white">
              <li>
                <a className="transition-opacity hover:opacity-80" href="#work">
                  Work
                </a>
              </li>
              <li>
                <a className="transition-opacity hover:opacity-80" href="#info">
                  Info
                </a>
              </li>
            </ul>
            <div className="mt-8">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#888888]">
                Contact
              </div>
              <ContactLinks layout="stacked" className="mt-4 max-w-[240px]" />
            </div>
          </div>
          <div className="sm:text-right">
            <p className="text-[13px] text-white md:text-[14px]">
              © {year} {site.name}. All Rights Reserved.
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#888888] sm:ml-auto sm:max-w-md sm:text-[13px] md:ml-auto">
              {site.footer.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}