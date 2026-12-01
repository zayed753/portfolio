import { site } from "@/data/site";

type ContactLinksProps = {
  layout?: "inline" | "stacked";
  className?: string;
};

export function ContactLinks({
  layout = "inline",
  className = "",
}: ContactLinksProps) {
  const { contact } = site;
  const base =
    layout === "inline"
      ? "flex flex-wrap items-center gap-2 sm:gap-2.5"
      : "flex flex-col items-stretch gap-2.5";

  return (
    <div className={`${base} ${className}`}>
      <a
        href={contact.upwork}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black transition-opacity hover:opacity-90 sm:text-[14px]"
      >
        Hire on Upwork
      </a>
      <a
        href={contact.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:text-[14px]"
      >
        GitHub
      </a>
    </div>
  );
}
