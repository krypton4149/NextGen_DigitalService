import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { Button } from "./Button";
import {
  PORTFOLIO_PROJECTS,
  isLogoMark,
  logoFitClass,
  projectLogo,
} from "@/lib/portfolio";

const HOME_CLIENT_COUNT = 4;

function logoShell(image: string) {
  if (image.includes("eventz") || image.includes("airsupra.png")) return "bg-navy";
  return "bg-white";
}

export function ClientTrustSection() {
  const featured = PORTFOLIO_PROJECTS.slice(0, HOME_CLIENT_COUNT);
  const remaining = PORTFOLIO_PROJECTS.length - featured.length;

  return (
    <section className="border-b border-border bg-surface">
      <div className="site-wrap py-14 lg:py-16">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Selected work</SectionLabel>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-foreground">
                Brands we
                <span className="text-coral"> move.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-[1.7] text-muted sm:text-right">
              Marketing, advertising and events — for clients who want results
              that show.
            </p>
          </div>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 md:mt-12 md:grid-cols-4 md:gap-4">
          {featured.map((client, index) => {
            const mark = projectLogo(client);
            const framed = isLogoMark(mark);
            return (
              <Reveal
                key={client.id}
                as="li"
                delayMs={Math.min(index * 70, 200)}
                variant={index % 2 === 0 ? "up" : "scale"}
              >
                <Link
                  href={`/work/${client.slug}`}
                  className="glass-card backdrop-blur-xl group flex h-full flex-col items-center px-4 py-10 text-center sm:px-5 sm:py-12"
                >
                  <span
                    className={`relative flex size-[5.5rem] items-center justify-center overflow-hidden rounded-full ring-2 ring-coral/25 transition duration-500 group-hover:ring-coral/60 sm:size-[6.25rem] ${logoShell(mark)}`}
                  >
                    <Image
                      src={mark}
                      alt=""
                      fill
                      unoptimized={framed}
                      className={
                        framed
                          ? logoFitClass(mark, { hover: true })
                          : "object-cover transition duration-500 group-hover:scale-105"
                      }
                      sizes="100px"
                      aria-hidden
                    />
                  </span>
                  <span className="eyebrow mt-6">{client.industry}</span>
                  <span className="mt-3 text-balance font-display text-[1.05rem] leading-snug tracking-tight text-foreground transition group-hover:text-coral sm:text-xl">
                    {client.name}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delayMs={80}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-10 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">
              {remaining > 0
                ? `${remaining} more on the work page.`
                : "Full stories on the work page."}
            </p>
            <Button href="/work" variant="outline">
              View more
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
