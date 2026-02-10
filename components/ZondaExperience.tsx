
'use client';

import { useMotionValueEvent, MotionValue } from 'framer-motion';
import { useState } from 'react';
import { carData } from '@/data/carData';
import { clsx } from 'clsx';

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    const [phase, setPhase] = useState<'hero' | 'design' | 'engine'>('hero');

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) {
            setPhase('hero');
        } else if (latest < 0.66) {
            setPhase('design');
        } else {
            setPhase('engine');
        }
    });

    return (
        <div className="fixed inset-0 z-10 pointer-events-none w-full h-full">
            {/* Dynamic HUD Lines (Decorative) */}
            <div className="absolute top-10 left-10 w-64 h-[1px] bg-white/20" />
            <div className="absolute bottom-10 right-10 w-64 h-[1px] bg-white/20" />

            {/* Content Container */}
            <div className="w-full h-full relative">

                {/* HERO PHASE (0-33%) */}
                <div className={clsx(
                    "absolute top-1/2 left-20 -translate-y-1/2 transition-opacity duration-700",
                    phase === 'hero' ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                )}>
                    <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-4">
                        {carData.hero.title}
                    </h1>
                    <p className="text-4xl text-pagani-gold font-rajdhani">{carData.hero.price}</p>
                </div>

                {/* DESIGN PHASE (33-66%) */}
                <div className={clsx(
                    "absolute top-1/2 right-20 -translate-y-1/2 max-w-xl text-right transition-all duration-700",
                    phase === 'design' ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                )}>
                    <h2 className="text-6xl text-pagani-gold mb-6">{carData.design.title}</h2>
                    <p className="text-xl leading-relaxed text-gray-300 font-rajdhani mb-8 border-r-2 border-pagani-gold pr-6">
                        {carData.design.description}
                    </p>
                    <ul className="flex flex-col items-end gap-2">
                        {carData.design.features.map((feature, i) => (
                            <li key={i} className="text-sm uppercase tracking-widest text-white/80 bg-white/5 px-4 py-1">
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ENGINE PHASE (66-100%) */}
                <div className={clsx(
                    "absolute bottom-20 left-20 transition-all duration-700",
                    phase === 'engine' ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}>
                    <h2 className="text-6xl text-pagani-gold mb-10">{carData.engine.title}</h2>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-6 font-rajdhani">
                        {carData.engine.specs.map((spec, i) => (
                            <div key={i} className="group">
                                <div className="text-gray-500 text-sm uppercase mb-1">{spec.label}</div>
                                <div className="text-3xl text-white group-hover:text-pagani-gold transition-colors">
                                    {spec.value}
                                </div>
                                <div className="h-[1px] w-full bg-white/10 mt-2 group-hover:bg-pagani-gold group-hover:w-full transition-all duration-500" />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
