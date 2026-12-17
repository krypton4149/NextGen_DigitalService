"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
] as const;

function navLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const html = document.documentElement;
    const { body } = document;
    const scrollY = window.scrollY;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      document.removeEventListener("keydown", onKey);
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  const floating = scrolled && !menuOpen;

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute top-7 left-0 h-px w-px"
      />
      <header
        data-scrolled={floating ? "true" : "false"}
        className="fixed inset-x-0 top-2.5 z-50 px-3 pt-[env(safe-area-inset-top)] sm:top-3 sm:px-5"
      >
        <div className="mx-auto flex h-12 max-w-5xl items-center gap-3 rounded-full border border-black/[0.06] bg-white px-2.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.18)] sm:h-14 sm:px-3">
          <Link
            href="/"
            prefetch
            aria-label="Shikohabad Creative Co."
            className="flex min-w-0 items-center gap-2 sm:gap-2.5"
          >
            <span
              aria-hidden
              className="shrink-0 text-[1.55rem] leading-none tracking-[-0.06em] text-[#171717] sm:text-[1.85rem]"
              style={{ fontFamily: "var(--font-mark), serif", fontStyle: "italic" }}
            >
              SC
            </span>
            <span className="w-px shrink-0 self-stretch bg-[#171717]/80 my-1.5" aria-hidden />
            <span className="min-w-0">
              <span className="block truncate text-[0.78rem] font-medium leading-none tracking-[-0.02em] text-[#171717] sm:text-[0.95rem]">
                Shikohabad Creative Co.
              </span>
              <span className="mt-1 block h-px bg-[#171717]" aria-hidden />
              <span className="mt-1 flex items-center gap-1 text-[0.4rem] font-medium uppercase leading-none tracking-[0.12em] text-[#171717] sm:text-[0.46rem]">
                <span>Digital</span>
                <span aria-hidden>|</span>
                <span>Events</span>
                <span aria-hidden>|</span>
                <span>Growth Agency</span>
              </span>
            </span>
          </Link>

          <nav className="hidden flex-1 justify-center lg:flex" aria-label="Main">
            <div className="flex items-center gap-0.5 rounded-full bg-[#e6e4e1] p-1">
              {links.map(({ href, label }) => {
                const active = navLinkActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    prefetch
                    className={`rounded-full px-3 py-1.5 text-[0.92rem] font-medium tracking-[-0.015em] transition ${
                      active
                        ? "bg-[#171717] text-white"
                        : "text-[#1a1a1a] hover:bg-white/80"
                    }`}
                    data-active={active ? "true" : "false"}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="ml-auto flex shrink-0 items-center">
            <Link
              href="/contact"
              prefetch
              className="hidden h-9 items-center gap-1 rounded-full bg-[#171717] px-4 text-[0.92rem] font-medium tracking-[-0.015em] text-white transition duration-300 hover:bg-black lg:inline-flex"
            >
              Let's Talk →
            </Link>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full bg-[#e6e4e1] text-[#171717] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? (
                <X className="size-5" strokeWidth={1.5} aria-hidden />
              ) : (
                <Menu className="size-5" strokeWidth={1.5} aria-hidden />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="h-[var(--site-header-height)] shrink-0" aria-hidden />

      {menuOpen ? (
        <div className="lg:hidden">
          <style>{`#mobile-nav{top:calc(env(safe-area-inset-top) + 4.15rem);max-height:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 5.25rem)}#mobile-nav .mobile-nav-link{font-family:var(--font-display),system-ui,sans-serif;font-weight:500;font-size:1.45rem;letter-spacing:-0.04em;line-height:1.05}#mobile-nav .mobile-nav-link.is-active{font-weight:700;letter-spacing:-0.045em}#mobile-nav .mobile-nav-meta{font-family:var(--font-body),system-ui,sans-serif;font-weight:500;font-size:0.92rem;letter-spacing:-0.02em}#mobile-nav .mobile-nav-mail{font-family:var(--font-body),system-ui,sans-serif;font-weight:500;font-size:0.82rem;letter-spacing:-0.015em}#mobile-nav .mobile-nav-wa{font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:0.92rem;letter-spacing:-0.03em}@media (min-width:640px){#mobile-nav{top:calc(env(safe-area-inset-top) + 4.85rem);max-height:calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 6rem)}#mobile-nav .mobile-nav-link{font-size:1.65rem}}`}</style>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-[#171717]/25"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav"
            className="mobile-menu fixed inset-x-3 z-[55] mx-auto max-w-5xl overflow-y-auto sm:inset-x-5"
            style={{
              borderRadius: "1.35rem",
              background: "rgba(255, 255, 255, 0.94)",
              border: "1px solid rgba(255, 255, 255, 0.7)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 24px 50px -24px rgba(23, 23, 23, 0.45)",
              backdropFilter: "blur(22px) saturate(1.35)",
              WebkitBackdropFilter: "blur(22px) saturate(1.35)",
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <nav className="flex flex-col px-5 pt-4 pb-2" aria-label="Mobile">
              {links.map(({ href, label }) => {
                const active = navLinkActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    prefetch
                    className={`mobile-nav-link flex min-h-11 items-center justify-between ${
                      active ? "is-active text-[#171717]" : "text-[#5e5e5e]"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                    {active ? (
                      <span className="size-1.5 shrink-0 rounded-full bg-[#171717]" aria-hidden />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
            <div className="mx-2 flex items-center gap-3 border-t border-black/10 px-2 pt-3 pb-3">
              <div className="min-w-0 flex-1">
                <a
                  href={`tel:${CONTACT_PHONE_TEL}`}
                  className="mobile-nav-meta block text-[#3f3f3f]"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mobile-nav-mail mt-0.5 block truncate text-[#6b6b6b]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-nav-wa inline-flex h-11 shrink-0 items-center rounded-full bg-[#171717] px-4 text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
