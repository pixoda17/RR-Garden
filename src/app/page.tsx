import { Hero } from "@/components/sections/Hero";
import { PlotOptions } from "@/components/sections/PlotOptions";
import { Location } from "@/components/sections/Location";
import { Gallery } from "@/components/sections/Gallery";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-x-clip pb-20 md:pb-0">
      <Hero />
      <PlotOptions />
      <Location />
      <Gallery />
      <About />
      <Contact />
    </main>
  );
}
