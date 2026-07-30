"use client"
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Logo() {
  const [isHacker, setIsHacker] = useState(true);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      
      // Halfway through the glitch, switch the underlying text
      setTimeout(() => {
        setIsHacker(prev => !prev);
      }, 150);
      
      // End the glitch
      setTimeout(() => {
        setIsGlitching(false);
      }, 300);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Link href="/" className="group relative flex items-center h-8 w-28 overflow-visible">
      <div className="absolute transition-all duration-300 group-hover:scale-105 w-full">
        
        {/* Base Text */}
        <div className={`transition-opacity duration-100 ${isGlitching ? 'opacity-0' : 'opacity-100'}`}>
          {isHacker ? (
            <div className="text-lg font-mono font-bold tracking-wide text-success relative">
              <span className="absolute -inset-1 blur-[2px]"></span>
              <span className="relative">&lt;ARJITH/&gt;</span>
            </div>
          ) : (
            <div className="text-xl font-bold font-sans uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
              ARJITH
            </div>
          )}
        </div>

        {/* Glitch Overlay (Visible only when glitching) */}
        {isGlitching && (
          <div className="absolute inset-0 w-full h-full">
            {/* Red/Magenta offset block */}
            <div className="absolute inset-0 text-lg font-mono font-bold tracking-widest text-[#eb6f92] glitch-layer-1 opacity-80 mix-blend-screen">
              {isHacker ? "<ARJITH/>" : "ARJITH"}
            </div>
            {/* Cyan/Blue offset block */}
            <div className="absolute inset-0 text-lg font-mono font-bold tracking-tight text-[#9ccfd8] glitch-layer-2 opacity-80 mix-blend-screen">
              {isHacker ? "<ARJITH/>" : "ARJITH"}
            </div>
            {/* White blocky core */}
            <div className="absolute inset-0 text-lg font-mono font-bold tracking-tight text-white glitch-layer-1" style={{ animationDuration: '0.1s' }}>
              {isHacker ? "<ARJITH/>" : "ARJITH"}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
