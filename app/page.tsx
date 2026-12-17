import { ClientTrustSection } from "@/components/ClientTrustSection";
import { Hero } from "@/components/Hero";
import { PillarsSection } from "@/components/PillarsSection";
import { ProofBar } from "@/components/ProofBar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ServicesTicker } from "@/components/ServicesTicker";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="color-band" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <ServicesTicker />
      <PillarsSection />
      <ProofBar />
      <ClientTrustSection />
      <ServicesGrid />
    </main>
  );
}
