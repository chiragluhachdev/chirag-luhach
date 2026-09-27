"use client";

// Mirrors Rêvera Studio's Services section (components/Services.tsx) so the two
// read identically. Class values are the ones Rêvera actually renders, e.g. its
// Tailwind 3 build drops `border-canvas/12` (falls back to gray-200) and lets
// `.eyebrow`'s stone colour win over `text-canvas/50`.

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { capabilities } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

export default function Capabilities() {
  const [active, setActive] = useState<string>(capabilities[0].id);

  return (
    <section
      id="capabilities"
      className="relative w-full overflow-hidden bg-ink py-28 font-sans text-canvas [font-feature-settings:'ss01','cv01','cv11'] lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-stone">
                Capabilities
              </span>
            </Reveal>
            {/* Line breaks differ by width: "build" joins the first line on desktop. */}
            <AnimatedHeading
              text="What I design, / build & ship."
              className="mt-5 max-w-3xl font-editorial text-5xl font-medium leading-[0.98] tracking-tight text-canvas sm:text-6xl lg:text-7xl xl:hidden"
            />
            <AnimatedHeading
              text="What I design, build / & ship."
              className="mt-5 hidden max-w-3xl font-editorial text-5xl font-medium leading-[0.98] tracking-tight text-canvas sm:text-6xl lg:text-7xl xl:block"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-pretty text-base leading-relaxed text-canvas/60">
              Every project, handled personally — from the first idea to the
              final deploy. No hand-offs, nothing lost in translation.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-gray-200">
          {capabilities.map((service, i) => {
            const isOpen = active === service.id;
            return (
              <Reveal key={service.id} y={20}>
                <div
                  className="border-b border-gray-200"
                  onMouseEnter={() => setActive(service.id)}
                >
                  <button
                    onClick={() => setActive(service.id)}
                    className="group flex w-full items-center gap-6 py-7 text-left lg:py-8"
                    aria-expanded={isOpen}
                  >
                    <span className="w-12 font-editorial text-lg text-canvas/40">
                      0{i + 1}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`font-editorial text-3xl font-medium tracking-tight transition-colors duration-500 sm:text-4xl lg:text-5xl ${
                          isOpen ? "text-canvas" : "text-canvas/55"
                        }`}
                      >
                        {service.title}
                      </span>
                    </span>
                    <span className="hidden max-w-xs flex-1 text-sm text-canvas/50 md:block">
                      {service.summary}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ease-expo ${
                        isOpen
                          ? "rotate-45 border-accent bg-accent text-canvas"
                          : "border-canvas/25 text-canvas/70"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:gap-12">
                          <div className="lg:col-span-5 lg:col-start-2">
                            <p className="text-pretty text-lg leading-relaxed text-canvas/75">
                              {service.detail}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                              {service.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="rounded-full border border-canvas/20 px-4 py-1.5 text-xs text-canvas/70"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-5">
                            <Image
                              src={service.image}
                              alt={service.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
