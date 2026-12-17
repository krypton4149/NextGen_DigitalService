import { Button } from "@/components/Button";
import { SectionLabel } from "@/components/SectionLabel";

type PageHeroProps = {
  label: string;
  title: React.ReactNode;
  body: string;
  cta?: { href: string; label: string };
  tone?: "light" | "navy";
};

export function PageHero({
  label,
  title,
  body,
  cta,
  tone = "light",
}: PageHeroProps) {
  void tone;

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="site-wrap relative py-14 sm:py-16 lg:py-20">
        <div className="hero-enter" style={{ animationDelay: "60ms" }}>
          <SectionLabel>{label}</SectionLabel>
        </div>
        <h1
          className="hero-enter display-title mt-6 max-w-3xl text-[clamp(2.4rem,5.5vw,4.2rem)] text-foreground"
          style={{ animationDelay: "160ms" }}
        >
          {title}
        </h1>
        <p
          className="hero-enter mt-5 max-w-lg text-[1rem] leading-[1.7] text-muted"
          style={{ animationDelay: "280ms" }}
        >
          {body}
        </p>
        {cta ? (
          <div className="hero-enter mt-8" style={{ animationDelay: "400ms" }}>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
