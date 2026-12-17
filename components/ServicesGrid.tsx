import Link from "next/link";
import { CORE_SERVICES } from "@/lib/services";
import { Button } from "@/components/Button";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="scroll-mt-24 relative overflow-hidden bg-background text-[#171717]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="agency-orb agency-orb-a absolute right-0 top-10 size-[20rem] opacity-35" />
      </div>
      <div className="site-wrap relative py-14 lg:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel className="text-coral">Capabilities</SectionLabel>
            <h2 className="display-title mt-5 max-w-xl text-[clamp(2.2rem,4.5vw,3.6rem)]">
              Built for brands
              <br />
              that want to <span className="text-coral">move.</span>
            </h2>
          </div>
          <Button href="/services" variant="primary">
            All services
          </Button>
        </div>

        <ul className="mt-12 flex flex-col gap-4">
          {CORE_SERVICES.map((service, index) => (
            <Reveal key={service.num} as="li" delayMs={Math.min(index * 70, 220)}>
              <Link
                href={service.href}
                className="glass-card backdrop-blur-xl group block px-5 py-5 transition duration-300 hover:-translate-y-0.5 sm:px-8 sm:py-7"
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 className="text-[1.2rem] font-semibold tracking-[-0.03em] text-[#171717] sm:text-[1.55rem]">
                    {service.title}
                  </h3>
                  <span className="shrink-0 pt-1 text-[0.95rem] font-medium text-[#9a9a9a]">
                    {service.num}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-[#6b6b6b]">
                  {service.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {service.tags.map((tag) => (
                    <li key={tag} className="glass-chip">
                      {tag.includes("/")
                        ? tag
                        : tag.charAt(0) + tag.slice(1).toLowerCase()}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
