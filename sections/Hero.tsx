import { ArrowDown, Download } from "lucide-react";
import HeroName from "@/components/HeroName";
import HeroTerminal from "@/components/HeroTerminal";
import links from "@/content/links.json";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-32 pb-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <HeroName />
        <p className="text-xl md:text-2xl font-medium leading-relaxed">
          Software Engineer <span className="text-iris">|</span> Systems &amp; Computer Architecture
        </p>
        <p className="mt-4 text-subtle dark:text-foreground/80">IIT Madras · BS in Data Science and Applications · Expected Jan 2027</p>
        <div className="flex flex-wrap gap-3 mt-8 mb-6">
          <a href="#projects" className="flex items-center gap-2 bg-foreground text-background px-4 py-3 rounded-lg font-semibold hover:bg-iris">
            View projects <ArrowDown size={16} />
          </a>
          <a download href="/resume.pdf" className="flex items-center gap-2 bg-surface border border-overlay px-4 py-3 rounded-lg font-semibold hover:text-iris">
            <Download size={16} /> Résumé
          </a>
        </div>
        <div className="flex gap-5 text-sm font-mono">
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <HeroTerminal />
    </section>
  );
}
