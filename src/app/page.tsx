import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import About from "@/components/sections/About";
import Research from "@/components/sections/Research";
import Publications from "@/components/sections/Publications";
import ConferencePapers from "@/components/sections/ConferencePapers";
import Projects from "@/components/sections/Projects";
import Awards from "@/components/sections/Awards";
import Teaching from "@/components/sections/Teaching";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroGeometric
        badge="Harran University · Engineering Faculty"
        title1="Dr. Yunus KAYA"
        title2="Geomatics & Remote Sensing"
      />
      <About />
      <Research />
      <Publications />
      <ConferencePapers />
      <Projects />
      <Awards />
      <Teaching />
      <Contact />
      <Footer />
    </main>
  );
}
