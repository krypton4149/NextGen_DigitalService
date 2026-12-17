import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";
import { SOCIAL_LINKS } from "@/lib/social";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
] as const;

function BrandMark() {
  return (
    <span className="flex min-w-0 items-center gap-3 text-white sm:gap-3.5">
      <span
        aria-hidden
        className="shrink-0 text-[2.7rem] leading-none tracking-[-0.06em] sm:text-[3.15rem]"
        style={{ fontFamily: "var(--font-mark), serif", fontStyle: "italic" }}
      >
        SC
      </span>
      <span className="my-0.5 w-px shrink-0 self-stretch bg-white/70" aria-hidden />
      <span className="min-w-0">
        <span className="block truncate text-[1rem] font-medium leading-none tracking-[-0.03em] sm:text-[1.12rem]">
          Shikohabad Creative Co.
        </span>
        <span className="mt-2 block h-px bg-white" aria-hidden />
        <span className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.5rem] font-medium uppercase leading-none tracking-[0.1em] text-white/80 sm:text-[0.58rem] sm:tracking-[0.16em]">
          <span>Digital</span>
          <span aria-hidden className="text-white/45">|</span>
          <span>Events</span>
          <span aria-hidden className="text-white/45">|</span>
          <span>Growth Agency</span>
        </span>
      </span>
    </span>
  );
}

export function Footer() {
  return (
    <footer id="site-footer" className="pb-[env(safe-area-inset-bottom)]">
      <section className="border-t border-black/10 bg-[#f7f6f4] text-[#171717]">
        <div className="site-wrap py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[#8a8a8a]">
                Shikohabad Creative Co.
              </p>
              <h2 className="mt-4 max-w-xl text-[clamp(2.7rem,6.2vw,4.6rem)] leading-[0.94] text-[#171717]">
                Marketing.
                <br />
                Advertising.
                <br />
                Events.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-12 w-fit items-center rounded-full bg-[#171717] px-6 text-[0.95rem] font-medium tracking-[-0.02em] text-white transition hover:bg-black"
            >
              Start a project →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] text-white">
        <div className="w-full px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
          <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <Link href="/" prefetch aria-label="Shikohabad Creative Co." className="inline-flex max-w-full shrink-0">
              <BrandMark />
            </Link>
            <p className="max-w-md text-[1.02rem] font-normal leading-[1.65] tracking-[-0.011em] text-white/60">
              Marketing, advertising and events — one team for brands that want to be seen, heard and experienced.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium tracking-[-0.015em] text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-white/70">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="break-all font-normal tracking-[-0.011em] hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_PHONE_TEL}`} className="font-normal tracking-[-0.011em] hover:text-white">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={CONTACT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-white">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-white">
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-[0.78rem] font-normal tracking-[0.01em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Shikohabad Creative Co. · Shikohabad, Uttar Pradesh</p>
            <p className="uppercase tracking-[0.16em]">Digital · Events · Growth Agency</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
