import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Connect from "@/components/sections/Connect";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Achievements />
      <Projects />
      <Connect />
    </main>
  );
}
