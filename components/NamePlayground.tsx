"use client"

export default function NamePlayground() {
  return (
    <section className="py-24 border-t border-surface bg-surface/5" id="name-playground">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold mb-4 text-accent-primary">Hero Typography Playground</h2>
          <p className="text-subtle">10 variations for the &quot;Arjith A R&quot; hero heading.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* 1. The Classic (Current) */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">1. The Classic</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              Arjith A R
            </h1>
          </div>

          {/* 2. The Dawn/Moon Gradient */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">2. The Nebula Gradient</span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-iris via-rose to-gold">
              Arjith A R
            </h1>
          </div>

          {/* 3. The Engineer Mono */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">3. The Engineer Mono</span>
            <h1 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-foreground flex items-center gap-4">
              <span className="text-subtle opacity-50">~</span>
              Arjith A R
              <span className="w-4 h-10 bg-accent-secondary animate-pulse" />
            </h1>
          </div>

          {/* 4. The Outline / Hollow */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">4. The Hollow Stroke</span>
            <h1 
              className="text-6xl md:text-7xl font-black uppercase tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "2px var(--foreground)" }}
            >
              ARJITH A R
            </h1>
          </div>

          {/* 5. The Component Split */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">5. The Component Split</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight flex gap-4">
              <span className="text-foreground">Arjith</span>
              <span className="text-accent-primary">A</span>
              <span className="text-accent-secondary">R</span>
            </h1>
          </div>

          {/* 6. The Glitch Mask */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6 overflow-hidden">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">6. The Glitch Mask</span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter relative group">
              <span className="absolute inset-0 text-love glitch-layer-1 opacity-70">Arjith A R</span>
              <span className="absolute inset-0 text-foam glitch-layer-2 opacity-70">Arjith A R</span>
              <span className="relative text-foreground mix-blend-overlay">Arjith A R</span>
            </h1>
          </div>

          {/* 7. The Serif Elegance (Using standard serif fallback) */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">7. The Editorial Serif</span>
            <h1 className="text-5xl md:text-6xl italic tracking-wide text-foreground" style={{ fontFamily: "Georgia, serif" }}>
              Arjith A. R.
            </h1>
          </div>

          {/* 8. The Staggered Weight */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">8. The Staggered Weight</span>
            <h1 className="text-5xl md:text-6xl tracking-tighter flex gap-3">
              <span className="font-light">Arjith</span>
              <span className="font-bold">A</span>
              <span className="font-black">R</span>
            </h1>
          </div>

          {/* 9. The Drop Shadow Brutalist */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">9. The Brutalist Block</span>
            <h1 
              className="text-5xl md:text-6xl font-black uppercase tracking-tight text-background bg-foreground px-4 py-2 border-4 border-surface"
              style={{ boxShadow: "8px 8px 0px var(--accent-primary)" }}
            >
              ARJITH A R
            </h1>
          </div>

          {/* 10. The Glow / Aura */}
          <div className="p-8 border border-surface bg-surface/20 rounded-xl flex flex-col items-center justify-center gap-6 bg-black/40">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">10. The Neural Aura</span>
            <h1 
              className="text-5xl md:text-6xl font-bold tracking-tight text-white"
              style={{ textShadow: "0 0 40px var(--iris), 0 0 20px var(--rose)" }}
            >
              Arjith A R
            </h1>
          </div>

        </div>
      </div>
    </section>
  );
}
