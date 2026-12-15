import { Dock } from "@/components/fis/Dock";
import { Defuzzifier, Figures, Inference, Rules, Surface } from "@/components/sections/Analysis";
import { Conclusion } from "@/components/sections/Conclusion";
import { Fuzzifier } from "@/components/sections/Fuzzifier";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Nav } from "@/components/ui/Nav";
import { FisProvider } from "@/lib/useFis";

export default function Home() {
  return (
    <FisProvider>
      <Nav />
      <main id="main-content">
        <Hero />
        <Problem />
        <Fuzzifier />
        <Rules />
        <Inference />
        <Defuzzifier />
        <Surface />
        <Figures />
        <Conclusion />
      </main>
      <Dock />
    </FisProvider>
  );
}
