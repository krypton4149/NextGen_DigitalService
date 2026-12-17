import Image from "next/image";
import { AnimatedWord } from "./AnimatedWord";
import { Button } from "./Button";
export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden text-[#171717]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="agency-orb agency-orb-a absolute -left-24 top-10 size-[28rem] opacity-80 sm:size-[36rem]" />
        <div className="agency-orb agency-orb-b absolute -right-20 bottom-0 size-[22rem] opacity-70 sm:size-[28rem]" />
      </div>

      <div className="site-wrap relative grid items-center gap-10 py-10 sm:gap-12 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="lg:col-span-6">
          <p
            className="hero-enter inline-flex max-w-full flex-wrap items-center gap-2 text-[1.05rem] font-normal text-[#2a2a2a]"
            style={{ animationDelay: "80ms" }}
          >
            Build campaigns in one studio — no handoffs
          </p>
          <h1
            className="hero-enter mt-5 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#171717] sm:mt-6 sm:text-[clamp(3.2rem,5.4vw,4.6rem)]"
            style={{ animationDelay: "180ms" }}
          >
            A studio that
            <br />
            performs
            <br />
            for{" "}
            <AnimatedWord
              words={["brands.", "people.", "events.", "growth."]}
            />
          </h1>
          <p
            className="hero-enter mt-6 max-w-xl text-[1.15rem] font-normal leading-[1.55] tracking-[-0.011em] text-[#2a2a2a]"
            style={{ animationDelay: "320ms" }}
          >
            Pick a direction, fill in the brief, and publish work you&apos;ll be
            proud to share. Marketing, advertising and events — beautiful, fast,
            and entirely yours.
          </p>
          <div
            className="hero-enter mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center"
            style={{ animationDelay: "440ms" }}
          >
            <Button href="/contact" className="w-full min-[480px]:w-auto">Start building</Button>
            <Button href="/work" variant="secondary" arrow={false} className="w-full min-[480px]:w-auto">
              See the work
            </Button>
          </div>
        </div>

        <div
          className="hero-enter-scale lg:col-span-6"
          style={{ animationDelay: "280ms" }}
        >
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-black/5 blur-3xl"
              aria-hidden
            />
            <div className="glass-card backdrop-blur-xl float-slow relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-black/8 px-4 py-3">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-black/15" />
                  <span className="size-2.5 rounded-full bg-black/15" />
                  <span className="size-2.5 rounded-full bg-black/15" />
                </div>
                <p className="text-[0.68rem] font-medium tracking-wide text-[#6b6b6b]">
                  shikohabad.studio
                </p>
                <span className="rounded-full border border-black/10 bg-[#f2f1ef] px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#171717]">
                  Live
                </span>
              </div>
              <div className="relative aspect-[5/4]">
                <Image
                  src="/images/Hero.png"
                  alt="Shikohabad Creative Co. — marketing, advertising and events"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 46vw"
                  className="object-contain object-center p-6"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
