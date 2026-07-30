"use client"
import { motion } from "framer-motion";

export default function LogoPlayground() {
  return (
    <section className="py-24 border-t border-surface bg-surface/5" id="logo-playground">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Logo Playground</h2>
          <p className="text-subtle">Check these 10 variations for the "ARJITH" logo. We can swap out the "AA" in the navbar once you decide.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1. The Minimalist */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">1. The Minimalist</span>
            <div className="text-3xl font-sans font-light tracking-[0.3em] text-foreground uppercase">
              Arjith
            </div>
          </div>

          {/* 2. The Gradient */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">2. The Gradient</span>
            <div className="text-4xl font-bold font-sans uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
              ARJITH
            </div>
          </div>

          {/* 3. The Hacker Mono */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-tight">3. The Hacker Mono</span>
            <div className="text-3xl font-mono font-bold tracking-wide text-success relative">
              <span className="absolute -inset-1 blur-sm"></span>
              <span className="relative">&lt;ARJITH/&gt;</span>
            </div>
          </div>

          {/* 4. The Outline */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">4. The Outline</span>
            <div 
              className="text-5xl font-black font-sans uppercase tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "1.5px var(--foreground)" }}
            >
              ARJITH
            </div>
          </div>

          {/* 5. The Split */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">5. The Split</span>
            <div className="text-4xl font-bold font-sans uppercase tracking-widest flex">
              <span className="text-foreground">ARJ</span>
              <span className="text-accent-primary">ITH</span>
            </div>
          </div>

          {/* 6. The Glitch */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4 relative group">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">6. The Glitch</span>
            <div className="text-4xl font-black font-sans uppercase tracking-tighter relative">
              <span className="absolute top-0 left-[2px] -z-10 text-accent-secondary opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">ARJITH</span>
              <span className="absolute top-0 -left-[2px] -z-10 text-[#eb6f92] opacity-70 group-hover:-translate-x-1 group-hover:translate-y-1 transition-transform">ARJITH</span>
              <span className="relative text-foreground">ARJITH</span>
            </div>
          </div>

          {/* 7. The Dot Accent */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">7. The Dot Accent</span>
            <div className="text-4xl font-bold font-sans lowercase tracking-tight text-foreground flex items-baseline">
              arjith<span className="text-accent-secondary text-5xl leading-none">.</span>
            </div>
          </div>

          {/* 8. The Staggered Weight */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">8. The Staggered</span>
            <div className="text-4xl font-sans uppercase tracking-wider">
              <span className="font-light">AR</span>
              <span className="font-semibold">JI</span>
              <span className="font-black">TH</span>
            </div>
          </div>

          {/* 9. The Drop Shadow */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">9. The Brutalist</span>
            <div 
              className="text-4xl font-black font-sans uppercase tracking-tight text-foreground bg-accent-primary px-3 py-1 border-2 border-foreground"
              style={{ boxShadow: "4px 4px 0px var(--foreground)" }}
            >
              ARJITH
            </div>
          </div>

          {/* 10. The Stacked Monogram */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-4">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">10. The Abstract Stack</span>
            <div className="flex flex-col text-3xl font-black font-sans uppercase tracking-tighter leading-[0.8] text-foreground opacity-90 hover:opacity-100 transition-opacity">
              <span>AR</span>
              <span className="text-accent-secondary ml-4">JI</span>
              <span className="text-accent-primary ml-8">TH</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
