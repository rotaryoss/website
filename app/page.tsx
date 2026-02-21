import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Connectors } from "@/components/sections/Connectors";
import { CIIntegration } from "@/components/sections/CIIntegration";
import { OpenSource } from "@/components/sections/OpenSource";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Connectors />
      <CIIntegration />
      <OpenSource />
      <Footer />
    </>
  );
}
