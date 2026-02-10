
'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { clsx } from 'clsx';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 px-8 py-6 transition-all duration-500",
                isScrolled ? "bg-pagani-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2">
                    {/* Logo Placeholder */}
                    <span className="font-orbitron font-bold text-2xl tracking-widest text-white">
                        LAMBORGHINI
                    </span>
                </div>

                <button className="relative group px-6 py-2 overflow-hidden border border-pagani-gold/50 rounded-sm">
                    <span className="absolute inset-0 w-full h-full bg-pagani-black transform origin-left scale-x-100 transition-transform duration-300 group-hover:scale-x-0 bg-opacity-0"></span>
                    <span className="relative z-10 font-rajdhani font-semibold text-lg tracking-wider text-pagani-gold group-hover:text-white transition-colors duration-300">
                        INQUIRE
                    </span>
                    <div className="absolute inset-0 bg-pagani-gold/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
            </div>
        </motion.nav>
    );
}
