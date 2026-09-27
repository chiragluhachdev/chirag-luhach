export const projects = [
  {
    id: "churro-academy",
    title: "Churro\nAcademy",
    description: "An online baking academy turning a passion for desserts into real skills through expert-led, certified courses.",
    year: "2026",
    tech: ["UI/UX", "Web Dev", "Course Platform"],
    image: "/images/projects/churrosz.png",
    link: "https://www.churroacademyglobal.com/",
  },
  {
    id: "ark-kidoid",
    title: "ARK Kidoid | MKP",
    description: "A dedicated application and website built for Masti Ki Paathshaala, teaching new skills in a joyful environment.",
    year: "2026",
    tech: ["Product Design", "UI/UX", "App Dev", "Web Dev"],
    image: "/images/projects/mkpx.png",
    link: "https://www.mastikipaathshaala.org/",
  },
  {
    id: "indian-sacred-roots",
    title: "Indian Sacred\nRoots",
    description: "A comprehensive digital platform dedicated to the spiritual heritage and temples of India.",
    year: "2026",
    tech: ["Web Dev", "UI/UX", "Database"],
    image: "/images/projects/templex.png",
    link: "https://www.indiansacredroots.com/",
  },
  {
    id: "mr-bites",
    title: "MR BITES",
    description: "Campus food ordering platform redefining student dining experiences and eliminating wait times.",
    year: "2026",
    tech: ["Product Strategy", "UI/UX", "Mobile App"],
    image: "/images/projects/mrbitesx.png",
    link: "https://www.mrbites.in/",
  },
  {
    id: "presnag",
    title: "PreSnag",
    description: "Restaurant SaaS ordering platform reimagining digital ordering and order management.",
    year: "2026",
    tech: ["Product Design", "Web Dev", "Backend"],
    image: "/images/projects/presnag2.png",
    link: "https://presnag.com",
  },
  {
    id: "miyaabi",
    title: "Miyaabi",
    description: "A modern fashion commerce platform for a contemporary clothing brand with immersive storytelling.",
    year: "2026",
    tech: ["Brand Identity", "E-Commerce", "UI/UX"],
    image: "/images/projects/miyaabix2.png",
    link: "https://miyaabi.vercel.app/",
  }
];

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
