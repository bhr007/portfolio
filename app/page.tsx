import DiffusionCanvas from "@/components/DiffusionCanvas";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Showreel from "@/components/Showreel";
import CreativePortfolio from "@/components/CreativePortfolio";
import CreativeWorkflow from "@/components/CreativeWorkflow";
import CreativeToolkit from "@/components/CreativeToolkit";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import ExperienceSection from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <DiffusionCanvas />
      <Hero />
      <About />
      <Showreel />
      <CreativePortfolio />
      <CreativeWorkflow />
      <CreativeToolkit />
      <Skills />
      <Projects />
      <Research />
      <ExperienceSection />
      <Certifications />
      <Contact />
    </div>
  );
}
