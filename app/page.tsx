
'use client';

import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import ZondaScrollCanvas from '@/components/ZondaScrollCanvas';
import ZondaExperience from '@/components/ZondaExperience';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main ref={containerRef} className="relative h-[500vh] bg-pagani-black">
      <Navbar />

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ZondaScrollCanvas
          scrollYProgress={scrollYProgress}
          totalFrames={150}
          imageFolderPath="/huracan-sequence"
        />
        <ZondaExperience scrollYProgress={scrollYProgress} />
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs font-orbitron animate-bounce z-50 pointer-events-none">
        SCROLL TO EXPLORE
      </div>
    </main>
  );
}
