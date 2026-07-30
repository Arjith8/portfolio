import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Learning from "@/sections/Learning";
import TechStack from "@/sections/TechStack";
import GitHubStats from "@/sections/GitHubStats";
import CodeforcesStats from "@/sections/CodeforcesStats";
import Philosophy from "@/sections/Philosophy";
import Blog from "@/sections/Blog";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Learning />
      <TechStack />
      <GitHubStats />
      <CodeforcesStats />
      <Philosophy />
      <Blog />
      <Contact />
    </div>
  );
}
