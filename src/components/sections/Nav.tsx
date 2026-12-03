"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scrollToId } from "@/components/SmoothScroll";
import Magnetic from "@/components/ui/Magnetic";
import { resume, socials } from "@/lib/data";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "capabilities", label: "Services" },
  { id: "contact", label: "Contact" },
];

/** Fixed top bar. Hides while scrolling down, comes back on the way up. */
export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[80] text-white mix-blend-difference"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
          <button onClick={() => go("top")} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white font-display text-sm font-bold transition-colors group-hover:bg-white group-hover:text-black">
              CL
            </span>
            <span className="hidden font-display text-sm font-bold uppercase tracking-[0.2em] sm:block">Chirag Luhach</span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.2em]"
              >
                {/* the clip is on this inner box, so the second copy can't peek out through the padding */}
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">{l.label}</span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" aria-hidden>
                    {l.label}
                  </span>
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:inline-block">
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-white px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
              >
                Résumé <ArrowUpRight size={14} />
              </a>
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-neutral-950 px-6 pb-10 pt-28 text-white"
          >
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(l.id)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4 text-left"
                >
                  <span className="font-sans text-xs text-white/40">0{i + 1}</span>
                  <span className="font-display text-5xl font-bold uppercase leading-none tracking-tight">{l.label}</span>
                </motion.button>
              ))}
            </nav>
            <div className="flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm uppercase tracking-widest text-white/60">
              {socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.name}
                </a>
              ))}
              <a href={resume} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Résumé
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
