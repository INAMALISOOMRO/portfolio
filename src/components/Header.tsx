/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from "react";
import { NAV_LINKS } from "../data";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  currentRoute?: string;
}

export default function Header({ onOpenResume, onOpenContact, currentRoute = "/" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    // Let the standard hash changes handle navigation reactively
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-bg-base/90 backdrop-blur-md border-b border-border-base transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo with specific capitalization: INAM ALi SoOMRO. */}
        <a 
          href="#/"
          onClick={(e) => handleLinkClick(e, "#/")}
          className="font-display font-extrabold text-[20px] md:text-[22px] tracking-tight hover:opacity-80 transition-opacity"
        >
          INAM ALi SoOMRO<span className="text-white">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isLinkActive = currentRoute === link.href.replace("#", "");
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-mono text-xs tracking-[0.15em] transition-colors relative py-2 group ${
                  isLinkActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-[1px] bg-white transition-all duration-300 ${
                  isLinkActive ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
              </a>
            );
          })}
        </nav>

        {/* Resume Action Button */}
        <div className="hidden md:block">
          <button
            onClick={onOpenResume}
            className="font-mono text-xs tracking-[0.1em] text-text-primary border border-border-base hover:border-text-primary px-5 py-2 hover:bg-white hover:text-bg-base transition-all duration-300 rounded-none cursor-pointer"
          >
            RESUME
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-text-primary p-1 hover:text-text-secondary transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-bg-base/80 backdrop-blur-lg border-t border-border-base z-30 flex flex-col justify-between p-8 animate-fade-in">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link, idx) => {
              const isLinkActive = currentRoute === link.href.replace("#", "");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-display text-2xl font-semibold tracking-wide transition-all duration-300 border-l pl-0 ${
                    isLinkActive 
                    ? "border-white pl-4 text-text-primary" 
                    : "border-transparent hover:border-white hover:pl-4 text-text-secondary hover:text-text-primary"
                  }`}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full text-center font-mono text-xs tracking-[0.1em] text-text-primary border border-border-base py-3.5 hover:bg-white hover:text-bg-base transition-all duration-300 rounded-none"
            >
              RESUME
            </button>
            <p className="font-mono text-[10px] text-text-secondary text-center tracking-[0.05em] uppercase">
              PORTFOLIO v2026.06 • BUILT FOR PRECISION
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
