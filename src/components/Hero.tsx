/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onViewWorkClick: () => void;
}

export default function Hero({ onViewWorkClick }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 pt-24 pb-16 overflow-hidden select-none"
    >
      {/* Absolute Background Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none font-display text-[24vw] font-extrabold tracking-tighter leading-none select-none">
        VOID
      </div>

      <div className="max-w-4xl relative z-10 flex flex-col items-start">
        {/* Greeting Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-mono text-xs md:text-sm tracking-[0.25em] text-text-secondary uppercase mb-6 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 bg-white shrink-0 block"></span>
          ASLAM-O-ALIKUM
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-display font-black text-[54px] sm:text-[76px] md:text-[104px] xl:text-[120px] leading-[0.9] tracking-tight text-white mb-6 select-all"
        >
          Inam Ali <br />
          Soomro<span className="text-text-secondary">.</span>
        </motion.h1>

        {/* Short Bio Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="font-sans text-sm md:text-base text-text-secondary font-light leading-relaxed max-w-2xl mb-10 select-text"
        >
          I'm Inam Ali Soomro, a Computer Science student and Web Developer passionate about creating modern digital solutions. I specialize in web development, software engineering, and problem-solving, with a strong interest in technology, innovation, and entrepreneurship. My goal is to build impactful products that contribute to the growth of the tech industry and help businesses succeed in the digital world.
        </motion.p>

        {/* View Work Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        >
          <button
            onClick={onViewWorkClick}
            className="group font-mono text-xs tracking-[0.15em] border border-border-base hover:border-text-primary px-8 py-4 flex items-center gap-4 bg-transparent text-text-primary hover:bg-white hover:text-black transition-all duration-500 rounded-none cursor-pointer"
          >
            VIEW WORK
            <ArrowRight 
              size={14} 
              className="text-text-secondary group-hover:text-black transition-transform duration-300 group-hover:translate-x-1" 
            />
          </button>
        </motion.div>
      </div>

      {/* Decorative vertical indicators */}
      <div className="absolute bottom-10 left-6 hidden md:flex items-center gap-4 font-mono text-[10px] text-text-secondary tracking-widest uppercase">
        <span className="w-8 h-[1px] bg-border-base"></span>
        <span>LATENCY: 1.2MS</span>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>STATE: ACTIVE</span>
      </div>

      <div className="absolute bottom-10 right-6 hidden md:flex flex-col items-end gap-1 font-mono text-[9px] text-text-secondary text-right tracking-[0.1em]">
        <p>SYSTEM REVISION: v12.0</p>
        <p>COORDINATES: UTC 3000</p>
      </div>
    </section>
  );
}
