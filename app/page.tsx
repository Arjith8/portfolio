import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import CurrentFocus from "@/sections/CurrentFocus";
import TechStack from "@/sections/TechStack";
import GitHubStats from "@/sections/GitHubStats";
import CodeforcesStats from "@/sections/CodeforcesStats";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <CurrentFocus />
      <TechStack />
      <GitHubStats />
      <CodeforcesStats />
      <Contact />
    </div>
  );
}
