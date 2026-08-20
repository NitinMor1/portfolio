import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import Resume from "@/components/sections/Resume";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <Resume />
      <SectionDivider />
      <Contact />
    </div>
  );
}
