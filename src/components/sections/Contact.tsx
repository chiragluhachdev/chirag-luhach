"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { scrollToId } from "@/components/SmoothScroll";
import { email, resume, socials } from "@/lib/data";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }));
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums" suppressHydrationWarning>{t || "—"}</span>;
}

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const lines = useRef<HTMLSpanElement[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines.current,
        { yPercent: 110 },
        {
          yPercent: 0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 80%", end: "top 30%", scrub: 1 },
        },
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const heading = [
    <>Let&apos;s <span className="text-red-600">build</span></>,
    <span key="s" className="text-outline [--outline:rgba(255,255,255,0.6)]">something</span>,
    <>interesting.</>,
  ];

  return (
    <section id="contact" ref={containerRef} className="relative w-full overflow-hidden bg-black px-6 pb-8 pt-24 text-white md:px-12 md:pt-36">
      <div className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-red-600/15 blur-[140px]" />

      <div className="relative mx-auto max-w-[1600px]">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">Contact · Have a project in mind?</span>

        <div className="mt-8 flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.85] tracking-tighter md:text-[8.5vw]">
            {heading.map((h, i) => (
              <span key={i} className="block overflow-hidden">
                <span ref={(el) => { if (el) lines.current[i] = el; }} className="block">
                  {h}
                </span>
              </span>
            ))}
          </h2>

          <Magnetic strength={0.4} className="self-start lg:self-end">
            <a
              href={`mailto:${email}?subject=New%20project`}
              className="group relative grid h-40 w-40 place-items-center overflow-hidden rounded-full bg-white text-black md:h-48 md:w-48"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-red-600 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
              <span className="relative flex flex-col items-center gap-1 font-display text-sm font-bold uppercase tracking-widest transition-colors duration-500 group-hover:text-white">
                <ArrowUpRight className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45" />
                Start a project
              </span>
            </a>
          </Magnetic>
        </div>

        {/* Email row */}
        <div className="mt-16 flex flex-col gap-4 border-y border-white/10 py-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <a href={`mailto:${email}`} className="group font-sans text-2xl font-medium tracking-tight md:text-4xl">
            <span className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 [background-image:linear-gradient(white,white)] group-hover:bg-[length:100%_1px]">
              {email}
            </span>
          </a>
          <button
            onClick={copy}
            className="flex items-center gap-2 self-start rounded-full border border-white/20 px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black md:self-auto"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-y-4 md:flex md:flex-wrap md:gap-x-12">
          {[...socials.filter((s) => s.name !== "Email"), { name: "Résumé", url: resume }].map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-sans text-lg uppercase tracking-widest text-white/80 transition-colors hover:text-white md:text-xl"
            >
              {link.name}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-24 flex flex-col gap-6 font-sans text-xs uppercase tracking-[0.2em] text-white/40 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Chirag Luhach</span>
          <span>
            India · <Clock /> IST
          </span>
          <button onClick={() => scrollToId("top")} className="group flex items-center gap-2 self-start transition-colors hover:text-white md:self-auto">
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
