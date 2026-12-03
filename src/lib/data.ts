export type Project = {
  id: string;
  title: string;
  description: string;
  year: string;
  tech: string[];
  image: string;
  link: string;
  /** Hover glow colour for the card. */
  accent: string;
  /** Short label shown above the title. */
  kind: string;
};

/** All work, in display order. Evowell first, Chicken Hut last. */
export const projects: Project[] = [
  {
    id: "evowell",
    title: "Evowell Nutrition",
    kind: "Health-tech platform",
    description:
      "Nutrition coaching built on Indian home food: AI drafts a personal diet and workout plan in seconds, a real coach reviews it, and clients follow it from their own dashboard.",
    year: "2026",
    tech: ["Product Design", "Full-stack", "AI", "Razorpay"],
    image: "/images/projects/evowell.jpg",
    link: "https://www.evowellnutrition.com",
    accent: "#22c55e",
  },
  {
    id: "churro-academy",
    title: "Churro Academy",
    kind: "Course platform",
    description:
      "An online baking academy turning a passion for desserts into real skills through expert-led, certified courses.",
    year: "2026",
    tech: ["UI/UX", "Web Dev", "Course Platform"],
    image: "/images/projects/churrosz.png",
    link: "https://www.churroacademyglobal.com/",
    accent: "#e8a33d",
  },
  {
    id: "ark-kidoid",
    title: "ARK Kidoid | MKP",
    kind: "App + website",
    description:
      "A dedicated app and website for Masti Ki Paathshaala, teaching new skills to kids and adults in a joyful environment.",
    year: "2026",
    tech: ["Product Design", "App Dev", "Web Dev"],
    image: "/images/projects/mkpx.png",
    link: "https://www.mastikipaathshaala.org/",
    accent: "#ff6a2b",
  },
  {
    id: "indian-sacred-roots",
    title: "Indian Sacred Roots",
    kind: "Heritage platform",
    description:
      "A digital home for the spiritual heritage and temples of India, with a searchable database behind it.",
    year: "2026",
    tech: ["Web Dev", "UI/UX", "Database"],
    image: "/images/projects/templex.png",
    link: "https://www.indiansacredroots.com/",
    accent: "#d4a24c",
  },
  {
    id: "mr-bites",
    title: "MR BITES",
    kind: "Campus food app",
    description:
      "Campus food ordering that ends the queue: students order ahead and pick up when it's ready.",
    year: "2026",
    tech: ["Product Strategy", "UI/UX", "Mobile App"],
    image: "/images/projects/mrbitesx.png",
    link: "https://www.mrbites.in/",
    accent: "#ef4444",
  },
  {
    id: "presnag",
    title: "PreSnag",
    kind: "Restaurant SaaS",
    description:
      "A restaurant SaaS that reimagines digital ordering and order management for busy kitchens.",
    year: "2026",
    tech: ["Product Design", "Web Dev", "Backend"],
    image: "/images/projects/presnag2.png",
    link: "https://presnag.com",
    accent: "#8b5cf6",
  },
  {
    id: "chicken-hut",
    title: "Chicken Hut",
    kind: "Ordering + shop admin",
    description:
      "Online ordering for a meat counter and tandoor restaurant: today's per-kg rates, a 180+ dish menu with portions and options, Razorpay checkout, and an admin that runs orders and prints GST bills.",
    year: "2026",
    tech: ["Web App", "Razorpay", "Admin Dashboard"],
    image: "/images/projects/chickenhut.jpg",
    link: "https://www.chickenhut.shop",
    accent: "#f2c230",
  },
];

export const socials = [
  { name: "Email", url: "mailto:chiragluhach.dev@gmail.com" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/chirag-luhach" },
  { name: "GitHub", url: "https://github.com/chiragluhach-droid" },
  { name: "Instagram", url: "https://www.instagram.com/_.chirag011/" },
];

export const email = "chiragluhach.dev@gmail.com";
export const resume = "/chirag-luhach-resume.pdf";

// Capabilities — mirrored from Rêvera Studio (05–08), the ones handled personally.
export type Capability = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  image: string;
};

export const capabilities: Capability[] = [
  {
    id: "web",
    title: "Web Development",
    summary: "Fast, polished websites and web apps.",
    detail:
      "I design and build performance-first websites and web apps with Next.js and React — accessible, animated, and easy to manage after launch.",
    deliverables: ["Design", "Next.js", "CMS", "Performance"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    summary: "Apps people keep on their home screen.",
    detail:
      "I design and develop native-feeling iOS and Android apps with React Native, taking them from first sketch to store launch.",
    deliverables: ["Product Design", "iOS", "Android", "Prototyping"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ai",
    title: "AI Automation",
    summary: "Intelligence built into everyday workflows.",
    detail:
      "I build custom AI features and automations that cut out repetitive work — from content pipelines to personalised user experiences.",
    deliverables: ["Strategy", "Integration", "Agents", "Ops"],
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "strategy",
    title: "Creative Strategy",
    summary: "The thinking behind every build.",
    detail:
      "I shape positioning, product direction and launch plans so every screen and every line of code serves a clear goal.",
    deliverables: ["Positioning", "Narrative", "Naming", "GTM"],
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
  },
];
