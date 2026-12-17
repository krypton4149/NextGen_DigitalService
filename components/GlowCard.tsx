"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

type GlowCardProps = {
  href: string;
  num: string;
  title: string;
  body: string;
  icon: ReactNode;
};

export function GlowCard({ href, num, title, body, icon }: GlowCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  function moveGlow(event: React.MouseEvent<HTMLAnchorElement>) {
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div className="glow-wrap relative h-full">
      <span className="glow-card-bloom" aria-hidden />
      <Link
        ref={cardRef}
        href={href}
        prefetch
        onMouseMove={moveGlow}
        style={{ ["--x" as string]: "50%", ["--y" as string]: "100%" }}
        className="glow-card glass-card backdrop-blur-xl group relative flex h-full flex-col p-6 sm:p-7"
      >
      <span className="glow-card-curve" aria-hidden />
      <span className="glow-card-spot" aria-hidden />

      <div className="relative flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-black/10 bg-[#f2f1ef] text-[#171717]">
          {icon}
        </span>
        <span className="pt-1 text-[0.95rem] font-medium text-[#9a9a9a]">
          0{num}
        </span>
      </div>

      <h3 className="relative mt-8 text-[1.15rem] font-semibold tracking-[-0.02em] text-[#171717]">
        {title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-[#6b6b6b]">
        {body}
      </p>
      <span className="glow-card-line relative mt-8" aria-hidden />
      </Link>
    </div>
  );
}
