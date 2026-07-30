import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Learning from "@/sections/Learning";
import TechStack from "@/sections/TechStack";
import GitHubStats from "@/sections/GitHubStats";
import Philosophy from "@/sections/Philosophy";
import Blog from "@/sections/Blog";
import Contact from "@/sections/Contact";
import LogoPlayground from "@/components/LogoPlayground";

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
      <Philosophy />
      <Blog />
      <Contact />
      <LogoPlayground />
    </div>
  );
}
