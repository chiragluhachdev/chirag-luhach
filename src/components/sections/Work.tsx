"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import { scrollToId } from "@/components/SmoothScroll";

const ease = [0.16, 1, 0.3, 1] as const;
const domain = (url: string) => new URL(url).host.replace(/^www\./, "");
const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Desktop showcase. The left stage stays put while the project list scrolls
 * past on the right; whichever project is in the middle of the screen takes
 * over the stage — its screenshot wipes in, the glow turns its colour and the
 * big index number rolls over.
 */
function Showcase() {
  const [view, setView] = useState({ active: 0, seq: 0 });
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const p = projects[view.active];

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.index);
          setView((v) => (v.active === i ? v : { active: i, seq: v.seq + 1 }));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.current.forEach((b) => b && io.observe(b));
    return () => io.disconnect();
  }, []);

  // pointer tilt for the stage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 120,
    damping: 18,
  });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 120,
    damping: 18,
  });
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [16, -16]), {
    stiffness: 120,
    damping: 18,
  });
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 120,
    damping: 18,
  });
  const glareX = useTransform(mx, (v) => `${(v + 0.5) * 100}%`);
  const glareY = useTransform(my, (v) => `${(v + 0.5) * 100}%`);
  const glare = useMotionTemplate`radial-gradient(500px circle at ${glareX} ${glareY}, rgba(255,255,255,0.14), transparent 55%)`;

  return (
    <div className="hidden grid-cols-12 gap-12 md:grid">
      {/* ---------- stage */}
      <div className="sticky top-0 col-span-7 flex h-screen items-center">
        <div
          className="relative w-full"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          {/* colour glow */}
          <motion.div
            animate={{ backgroundColor: p.accent }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute inset-[8%] rounded-full opacity-30 blur-[110px]"
          />

          {/* giant rolling index */}
          <div className="pointer-events-none absolute -left-[0.12em] -top-[0.5em] z-20 h-[1em] overflow-hidden font-display text-[9vw] font-bold leading-none tracking-tighter drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={view.active}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.8, ease }}
                className="block"
                style={{ color: p.accent }}
              >
                {num(view.active)}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* frame */}
          <div className="relative z-10 [perspective:1800px]">
            <motion.a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              style={{ rotateX: rotX, rotateY: rotY }}
              className="relative block overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </span>
                <span className="relative mx-auto flex h-6 min-w-56 items-center justify-center overflow-hidden rounded-md bg-white/5 px-4 font-sans text-xs text-white/60">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={p.id}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="flex items-center gap-2"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: p.accent }}
                      />
                      {domain(p.link)}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="w-10" />
              </div>

              <div className="relative aspect-[16/10] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={p.id}
                    style={{ zIndex: view.seq }}
                    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{
                      opacity: 0,
                      transition: { delay: 0.9, duration: 0.01 },
                    }}
                    transition={{ duration: 0.95, ease }}
                    className="absolute inset-0"
                  >
                    <motion.div
                      style={{ x: imgX, y: imgY }}
                      initial={{ scale: 1.3 }}
                      animate={{ scale: 1.08 }}
                      transition={{ duration: 1.4, ease }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={p.image}
                        alt={`${p.title} website`}
                        fill
                        sizes="60vw"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <motion.div
                  style={{ background: glare }}
                  className="pointer-events-none absolute inset-0 z-[999]"
                />
              </div>
            </motion.a>
          </div>

          {/* meta + progress */}
          <div className="relative z-10 mt-6 flex items-center gap-6 font-sans text-xs uppercase tracking-[0.2em] text-white/50">
            <span className="tabular-nums text-white">
              {num(view.active)}{" "}
              <span className="text-white/30">
                / {num(projects.length - 1)}
              </span>
            </span>
            <div className="flex flex-1 gap-1.5">
              {projects.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => scrollToId(`work-${q.id}`)}
                  aria-label={`Show ${q.title}`}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10 transition-[height] group-hover:h-1">
                    <motion.span
                      animate={{
                        scaleX: i < view.active ? 1 : i === view.active ? 1 : 0,
                      }}
                      transition={{ duration: 0.6, ease }}
                      className="block h-full origin-left"
                      style={{
                        background:
                          i === view.active
                            ? q.accent
                            : "rgba(255,255,255,0.5)",
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <span className="min-w-40 text-right">{p.kind}</span>
          </div>
        </div>
      </div>

      {/* ---------- list */}
      <div className="col-span-5">
        {projects.map((q, i) => {
          const on = i === view.active;
          return (
            <div
              key={q.id}
              id={`work-${q.id}`}
              data-index={i}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className="flex min-h-[85vh] flex-col justify-center py-10"
            >
              <div
                className={`transition-opacity duration-700 ${on ? "opacity-100" : "opacity-30"}`}
              >
                <p className="flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
                  <span
                    className="h-2 w-2 rounded-full transition-transform duration-500"
                    style={{
                      background: q.accent,
                      transform: on ? "scale(1.4)" : "scale(1)",
                    }}
                  />
                  {num(i)} · {q.kind} · {q.year}
                </p>
                <h3
                  className={`mt-5 font-display text-[4.4vw] font-bold uppercase leading-[0.88] tracking-tighter transition-colors duration-700 ${
                    on
                      ? "text-white"
                      : "text-outline [--outline:rgba(255,255,255,0.55)]"
                  }`}
                >
                  {q.title}
                </h3>
                <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-white/60">
                  {q.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {q.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 font-sans text-[10px] uppercase tracking-widest text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={q.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.2em]"
                >
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:border-transparent group-hover:bg-[var(--acc)] group-hover:text-black"
                    style={{ ["--acc" as string]: q.accent }}
                  >
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                  </span>
                  <span
                    className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]"
                    style={{
                      backgroundImage: `linear-gradient(${q.accent}, ${q.accent})`,
                    }}
                  >
                    {domain(q.link)}
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** True below the md breakpoint (phones), where the cards stack like a deck. */
const MOBILE = "(max-width: 767px)";
function useIsMobile() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(MOBILE);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(MOBILE).matches,
    () => false,
  );
}

const STACK_TOP = 84; // px from the top where the first card sticks
const STACK_STEP = 12; // each later card sits a little lower, so the edges peek out

/**
 * A project card that tilts towards the pointer with a coloured spotlight.
 * On phones it is sticky: the next card slides over it and it shrinks back
 * into the stack.
 */
function Card({
  p,
  index,
  total,
  progress,
  mobile,
}: {
  p: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  mobile: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shrinkTo = 1 - (total - 1 - index) * 0.035;
  const stackScale = useTransform(
    progress,
    [index / total, 1],
    [1, mobile ? shrinkTo : 1],
  );
  const dim = useTransform(
    progress,
    [index / total, Math.min(1, (index + 1) / total)],
    [0, mobile && index < total - 1 ? 0.45 : 0],
  );
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotX = useSpring(useTransform(my, [0, 1], [5, -5]), {
    stiffness: 150,
    damping: 20,
  });
  const rotY = useSpring(useTransform(mx, [0, 1], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });
  const imgX = useSpring(useTransform(mx, [0, 1], [12, -12]), {
    stiffness: 150,
    damping: 20,
  });
  const imgY = useSpring(useTransform(my, [0, 1], [10, -10]), {
    stiffness: 150,
    damping: 20,
  });
  const lx = useTransform(mx, (v) => `${v * 100}%`);
  const ly = useTransform(my, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${lx} ${ly}, ${p.accent}40, transparent 60%)`;

  return (
    <div
      className="sticky md:static"
      style={{ top: mobile ? STACK_TOP + index * STACK_STEP : undefined }}
    >
      <motion.div style={{ scale: stackScale }} className="relative origin-top">
        <Reveal y={50} delay={mobile ? 0 : (index % 2) * 0.1}>
          <div className="[perspective:1400px]">
            <motion.a
              ref={ref}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              style={{ rotateX: rotX, rotateY: rotY }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const r = ref.current!.getBoundingClientRect();
                mx.set((e.clientX - r.left) / r.width);
                my.set((e.clientY - r.top) / r.height);
              }}
              onPointerLeave={() => {
                mx.set(0.5);
                my.set(0.5);
              }}
              className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-neutral-950 p-3 shadow-[0_-24px_48px_-12px_rgba(0,0,0,0.9)] md:shadow-none transition-[border-color] duration-500 hover:border-white/25"
            >
              {/* spotlight */}
              <motion.div
                style={{ background: spotlight }}
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div
                className={`relative z-10 overflow-hidden rounded-[1.25rem] aspect-[16/11]`}
              >
                <motion.div
                  style={{ x: imgX, y: imgY }}
                  className="absolute -inset-4"
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} website`}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  {p.kind}
                </span>
                <span
                  className="absolute right-4 top-4 grid h-11 w-11 scale-75 place-items-center rounded-full text-black opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                  style={{ background: p.accent }}
                >
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-6 px-3 pb-3 pt-6">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-xs tabular-nums text-white/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-tight text-white md:text-4xl">
                      <span
                        className="bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 group-hover:bg-[length:100%_2px]"
                        style={{
                          backgroundImage: `linear-gradient(${p.accent}, ${p.accent})`,
                        }}
                      >
                        {p.title}
                      </span>
                    </h3>
                  </div>
                  <p className="mt-3 line-clamp-2 max-w-md font-sans text-sm leading-relaxed text-white/60 md:line-clamp-none">
                    {p.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-3 py-1 font-sans text-[10px] uppercase tracking-widest text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="rounded-full px-3 py-1 font-sans text-[10px] uppercase tracking-widest text-white/40">
                    {p.year}
                  </span>
                </div>
              </div>
            </motion.a>
          </div>
        </Reveal>
        {/* darkens a card once the next one covers it (phones only) */}
        <motion.div
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-black md:hidden"
        />
      </motion.div>
    </div>
  );
}

export default function Work() {
  const mobile = useIsMobile();
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start start", "end end"],
  });
  return (
    <section
      id="work"
      className="relative w-full bg-black py-24 text-white md:pb-12 md:pt-36"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <Reveal>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">
                Selected work · {projects.length} live products
              </span>
            </Reveal>
            <AnimatedHeading
              text="Things / I've shipped."
              className="mt-5 font-display text-[13vw] font-bold uppercase leading-[0.85] tracking-tighter md:text-[7vw]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm font-sans text-base leading-relaxed text-white/60">
              Startups, brands and local businesses — each one designed, built
              and launched end to end. Scroll through them, and click any one to
              open the live site.
            </p>
          </Reveal>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-5 pb-6 md:hidden">
          {projects.map((p, i) => (
            <Card
              key={p.id}
              p={p}
              index={i}
              total={projects.length}
              progress={scrollYProgress}
              mobile={mobile}
            />
          ))}
        </div>
        <Showcase />
      </div>
    </section>
  );
}
