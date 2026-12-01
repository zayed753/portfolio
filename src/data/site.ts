export const site = {
  name: "Zayed Khan",
  role: "Software Developer",
  siteUrl: "https://portfolio-five-weld-8qjpw8tl70.vercel.app",
  heroLine1: "I fix and finish half-built",
  heroLine2Sans: "Next.js, Supabase & Stripe apps — ",
  heroLine2Serif: "and add AI features that work.",
  bioPrimary:
    "Freelance software developer in Dhaka, Bangladesh — shipping for clients in the US, UK, and EU.",
  bioSecondary:
    "Next.js · Supabase · Stripe · Python automation · AI integrations",
  contact: {
    upwork: "https://www.upwork.com/freelancers/~01b39c24cebae73e53",
    github: "https://github.com/zayed753",
  },
  info: {
    kicker: "About",
    headlineSans: "Software developer in Dhaka — ",
    headlineAccent: "I help teams ship.",
    aboutParagraphs: [
      "I'm Zayed Khan, a software developer based in Dhaka, Bangladesh. I freelance on Upwork and work with founders and teams in high-income markets who need someone to take a half-built product across the finish line.",
      "I also built BraidBook, a salon booking demo with seeded data, to exercise marketplace-style flows end to end.",
      "On Upwork I completed a contract for E55 Solutions delivering a Python UI-automation bot; the client left a 5-star review.",
      "If you have a stuck Next.js app, messy Supabase schema, Stripe integration, or need pragmatic AI features — that's where I focus.",
    ],
    skillsEyebrow: "Skills",
  },
  footer: {
    copyrightYear: 2026,
    tagline: "Available for freelance contracts on Upwork.",
    portfolioNote: "",
  },
} as const;

export type ProjectDetailRow = {
  layout: "textLeftImageRight" | "imageLeftTextRight";
  image?: string;
  alt: string;
  text: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  /** Path under /public or absolute https URL; omit for text-only cards */
  image?: string;
  href: string;
  detailRows: ProjectDetailRow[];
  /** When true, list card shows copy without a screenshot mockup */
  textOnly?: boolean;
  /** Shown on text-only list cards instead of repeating the subtitle */
  tags?: string[];
};

export const projects: Project[] = [
  {
    id: "braid-book",
    title: "BraidBook",
    subtitle:
      "Salon booking demo with seeded stylist and appointment data — explores marketplace-style discovery and booking flows, not a production marketplace.",
    image: "/projects/braidbook1.webp",
    href: "https://braid-book.vercel.app/",
    detailRows: [
      {
        layout: "textLeftImageRight",
        image: "/projects/braidbook1.webp",
        alt: "BraidBook demo homepage",
        text: "Demo app with role-based views — clients browse stylists by city while salon owners manage bookings and services. Data is seeded for demonstration, not live production users.",
      },
      {
        layout: "imageLeftTextRight",
        image: "/projects/braidbook-booking.png",
        alt: "BraidBook service catalog with sticky booking panel",
        text: "Service catalog with category filters, transparent pricing, and a sticky Book Now panel — mobile-first layout that keeps checkout one tap away.",
      },
      {
        layout: "textLeftImageRight",
        image: "/projects/braidbook-dashboard.png",
        alt: "BraidBook salon scheduling calendar",
        text: "Salon scheduling dashboard with month and day views and color-coded appointments — useful as a UI prototype for booking products.",
      },
      {
        layout: "imageLeftTextRight",
        image: "/projects/braidbook-appointments.png",
        alt: "BraidBook customer appointment management screen",
        text: "Customer appointment list with status badges and reschedule or cancel actions — self-serve patterns common in booking SaaS.",
      },
      {
        layout: "textLeftImageRight",
        image: "/projects/braidbook-create-appointment.png",
        alt: "BraidBook create appointment flow",
        text: "Guided appointment creation: client, services, date, and time — staff-side booking flow built as a demo, not a deployed client product.",
      },
    ],
  },
  {
    id: "e55-automation",
    title: "E55 Solutions",
    subtitle:
      "Python UI-automation bot for an Upwork client (E55 Solutions), delivered and rated 5 stars.",
    href: "#",
    textOnly: true,
    tags: ["Python", "UI automation", "Delivered on Upwork", "5★ client review"],
    detailRows: [
      {
        layout: "textLeftImageRight",
        alt: "E55 Solutions engagement",
        text: "Contract work on Upwork: built a Python bot to automate repetitive UI tasks for E55 Solutions. Scope was delivery-focused — reliable automation the client could run without hand-holding. They rated the engagement 5 stars after delivery.",
      },
    ],
  },
];

export type ExperienceRow = {
  category: string;
  skillsLine: string;
  description: string;
};

export const experienceRows: ExperienceRow[] = [
  {
    category: "Full-stack",
    skillsLine: "Next.js, React, TypeScript, Node.js, Tailwind CSS",
    description:
      "Shipping client-facing web apps: routing, auth, dashboards, and polish — especially rescuing half-built Next.js codebases.",
  },
  {
    category: "Data & payments",
    skillsLine: "Supabase, PostgreSQL, Stripe",
    description:
      "Schema design, RLS policies, webhooks, and checkout flows — the integrations that block many MVPs from going live.",
  },
  {
    category: "Automation & AI",
    skillsLine: "Python, AI APIs",
    description:
      "UI automation scripts, LLM-backed features, and practical AI tooling — scoped to what actually ships, not slide-deck demos.",
  },
];