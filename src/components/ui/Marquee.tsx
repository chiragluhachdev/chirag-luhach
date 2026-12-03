import { ReactNode } from "react";

/** Endless horizontal ticker. Content is rendered twice so the loop is seamless. */
export default function Marquee({
  children,
  speed = 30,
  className = "",
  reverse = false,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div className={`marquee flex overflow-hidden ${className}`}>
      <div
        className="marquee-track flex w-max shrink-0"
        style={{ ["--marquee-speed" as string]: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
