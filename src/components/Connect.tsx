/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Github, Linkedin, ArrowRight, ExternalLink } from "lucide-react";

interface ConnectProps {
  onOpenContact: () => void;
}

export default function Connect({ onOpenContact }: ConnectProps) {
  const currentYear = new Date().getFullYear();

  return (
    <section 
      id="contact" 
      className="py-12 md:py-20 max-w-7xl mx-auto px-6 relative select-none flex flex-col justify-between min-h-[70vh]"
    >
      <div className="flex flex-col items-center text-center justify-center space-y-10 my-12">
        {/* Subtitle label */}
        <div className="font-mono text-xs text-text-secondary tracking-[0.25em] uppercase flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 bg-white block"></span>
          CONNECT
        </div>

        {/* Big high-contrast email link heading */}
        <a 
          href="mailto:hello@inam.dev"
          className="font-display font-black text-4xl sm:text-6xl md:text-7xl xl:text-8xl text-white tracking-tight leading-none hover:opacity-85 transition-opacity duration-300 relative select-all"
        >
          hello@inam.dev
        </a>

        {/* Send message trigger button */}
        <div>
          <button
            onClick={onOpenContact}
            className="group font-mono text-xs tracking-[0.15em] border border-border-base hover:border-text-primary px-8 py-4.5 bg-transparent text-text-primary hover:bg-white hover:text-black transition-all duration-500 rounded-none cursor-pointer flex items-center gap-3"
          >
            SEND A MESSAGE
            <Mail size={12} className="text-text-secondary group-hover:text-black transition-transform duration-300 group-hover:scale-110" />
          </button>
        </div>

        {/* Social media connections list */}
        <div className="flex items-center gap-12 pt-8">
          <a
            href="https://github.com/inamalisoomro"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text-secondary hover:text-text-primary transition-all duration-300 flex items-center gap-2 group tracking-widest uppercase cursor-pointer"
          >
            GITHUB 
            <Github size={12} className="opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-all" />
          </a>
          
          <a
            href="https://linkedin.com/in/inamalisoomro"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text-secondary hover:text-text-primary transition-all duration-300 flex items-center gap-2 group tracking-widest uppercase cursor-pointer"
          >
            LINKEDIN 
            <Linkedin size={12} className="opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>
      </div>

      {/* Grid footer information lines */}
      <div className="mt-20 border-t border-border-base pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 text-left">
          <p className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">
            © {currentYear} PORTFOLIO. BUILT WITH SYSTEM PRECISION.
          </p>
        </div>
        
        <div className="md:col-span-2 text-center">
          <span className="font-display text-[11px] font-black text-white tracking-wide">
            INAM
          </span>
        </div>

        <div className="md:col-span-5 flex justify-end gap-6">
          <a 
            href="https://github.com/inamalisoomro" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="font-mono text-[10px] text-text-secondary hover:text-white transition-colors cursor-pointer"
          >
            SOURCE
          </a>
          <span className="text-border-base font-mono text-[10px] select-none">|</span>
          <a 
            href="#home" 
            className="font-mono text-[10px] text-text-secondary hover:text-white transition-colors cursor-pointer"
          >
            SITEMAP
          </a>
        </div>
      </div>
    </section>
  );
}
