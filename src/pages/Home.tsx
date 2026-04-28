import { Hero } from "../components/sections/Hero";
import { Numbers } from "../components/sections/Numbers";
import { FeaturedCatalog } from "../components/sections/FeaturedCatalog";
import { Timeline } from "../components/sections/Timeline";
import { Manifesto } from "../components/sections/Manifesto";
import { Testimonials } from "../components/sections/Testimonials";
import { Features } from "../components/sections/Features";
import { FinalCTA } from "../components/sections/FinalCTA";

export function Home() {
  return (
    <main>
      <Hero />
      <Numbers />
      <FeaturedCatalog />
      <Timeline />
      <Manifesto />
      <Testimonials />
      <Features />
      <FinalCTA />
    </main>
  );
}
