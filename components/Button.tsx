import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";

const base =
  "btn-shine group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[0.95rem] font-medium tracking-[-0.015em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#171717] text-white hover:bg-black focus-visible:outline-[#171717]",
  secondary:
    "border border-black/15 bg-white text-[#171717] hover:border-black/40 hover:bg-[#f7f6f4] focus-visible:outline-[#171717]",
  outline:
    "border border-black/15 bg-transparent text-foreground hover:border-black hover:bg-white focus-visible:outline-[#171717]",
  ghost:
    "bg-transparent px-0 text-foreground hover:text-black focus-visible:outline-[#171717]",
};

type ButtonProps = {
  variant?: Variant;
  href: string;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export function Button({
  variant = "primary",
  href,
  children,
  className,
  arrow = true,
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      prefetch
      className={`${base} ${variants[variant]} ${className ?? ""}`}
      {...props}
    >
      <span className="relative z-[1]">{children}</span>
      {arrow ? (
        <span
          className="relative z-[1] transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        >
          →
        </span>
      ) : null}
    </Link>
  );
}
