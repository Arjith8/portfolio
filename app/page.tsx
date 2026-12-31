import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import TechStack from "@/sections/TechStack";
import CurrentFocus from "@/sections/CurrentFocus";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <section id="education" className="block-section">
        <h2>Education</h2>
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <h3>IIT Madras</h3>
            <p>BS in Data Science and Applications</p>
          </div>
          <p className="font-mono dark:text-foam text-pine">Expected Jan 2027</p>
        </div>
      </section>
      <TechStack />
      <CurrentFocus />
      <Contact />
    </>
  );
}
