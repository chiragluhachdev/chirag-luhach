"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Marquee from "@/components/ui/Marquee";

const stack = [
  "React", "Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL",
  "AWS", "React Native", "Three.js", "GSAP", "Tailwind", "Razorpay", "OpenAI / Groq",
];

const achievements = [
  "Built multiple production-ready SaaS and mobile products for startups, companies, and individuals.",
  "Secured ₹80,000 startup funding from Manav Rachna University.",
  "Engineered immersive 3D web experiences and high-performance digital interfaces.",
  "Led end-to-end product development from idea, design, development to deployment.",
];

const stats = [
  { v: "10+", l: "Live products" },
  { v: "₹80K", l: "Startup funding received" },
  { v: "1:1", l: "Idea to deploy, personally" },
];

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        backgroundColor: "#ffffff",
        color: "#000000",
        ease: "none",
        scrollTrigger: { trigger: containerRef.current, start: "top bottom", end: "top 30%", scrub: 1 },
      });

      const words = textRef.current?.querySelectorAll("span.word");
      if (words) {
        gsap.fromTo(
          words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: textRef.current, start: "top 75%", end: "bottom 45%", scrub: 1 },
          },
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: contentRef.current, start: "top 85%" },
          },
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const paragraph =
    "I build digital products for businesses and startups — from websites and web apps to SaaS platforms and custom software. Full-stack development, product thinking and execution, under one roof.";

  return (
    <section id="about" ref={containerRef} className="relative w-full overflow-hidden bg-black pt-24 text-white md:pt-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex items-center gap-4">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] opacity-50">About</span>
          <span className="h-px flex-1 bg-current opacity-15" />
        </div>
        <h2 className="mt-8 font-display text-4xl font-bold uppercase md:text-6xl">Chirag Luhach</h2>

        <p ref={textRef} className="mt-10 max-w-5xl font-sans text-3xl font-medium leading-[1.15] tracking-tight md:text-6xl">
          {paragraph.split(" ").map((word, i) => (
            <span key={i} className="word inline-block pr-[0.25em]">
              {word}
            </span>
          ))}
        </p>

        <div ref={contentRef} className="mt-20 md:mt-28">
          {/* Stats */}
          <div className="grid grid-cols-1 border-y border-current/15 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.l} className="group border-b border-current/15 py-8 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
                <p className="font-display text-6xl font-bold tracking-tight transition-colors duration-500 group-hover:text-red-600 md:text-7xl">{s.v}</p>
                <p className="mt-2 font-sans text-sm uppercase tracking-[0.15em] opacity-50">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 md:grid-cols-2 md:gap-24">
            <div className="flex flex-col">
              <p className="mb-6 font-sans text-sm font-bold uppercase tracking-[0.2em] opacity-50">Education</p>
              <h3 className="font-display text-2xl font-bold uppercase">Bachelor of Technology</h3>
              <p className="font-sans text-lg opacity-80">Manav Rachna University</p>
              {/* Campus photo fills the space beside the achievements list (desktop only). */}
              <div className="group relative mt-10 hidden min-h-[260px] flex-1 overflow-hidden rounded-2xl md:block">
                <Image
                  src="/images/manav-rachna.jpg"
                  alt="Manav Rachna University campus"
                  fill
                  sizes="(max-width: 1600px) 45vw, 720px"
                  className="object-cover object-[50%_45%] grayscale transition-[filter,transform] duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  Manav Rachna · Faridabad
                </span>
              </div>
            </div>
            <div>
              <p className="mb-6 font-sans text-sm font-bold uppercase tracking-[0.2em] opacity-50">Key achievements</p>
              <ul className="flex flex-col">
                {achievements.map((a, i) => (
                  <li key={i} className="group flex items-start gap-5 border-b border-current/10 py-5 first:pt-0">
                    <span className="mt-1 font-sans text-xs tabular-nums opacity-40">0{i + 1}</span>
                    <p className="font-sans text-lg leading-relaxed opacity-90 transition-transform duration-500 group-hover:translate-x-2 md:text-xl">{a}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Stack ticker */}
      <div className="mt-20 border-t border-current/15 py-6 md:mt-28">
        <p className="mb-5 px-6 font-sans text-sm font-bold uppercase tracking-[0.2em] opacity-50 md:px-12">Stack</p>
        <Marquee speed={40}>
          {stack.map((s) => (
            <span key={s} className="mx-2 rounded-full border border-current/20 px-6 py-3 font-display text-lg font-bold uppercase tracking-wide transition-colors hover:bg-black hover:text-white md:text-2xl">
              {s}
            </span>
          ))}
        </Marquee>
        <Marquee speed={46} reverse className="mt-3">
          {[...stack].reverse().map((s) => (
            <span key={s} className="mx-2 px-6 py-3 font-display text-lg font-bold uppercase tracking-wide opacity-25 md:text-2xl">
              {s}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
