/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Printer, Download, Eye, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const triggerPrint = () => {
    window.print();
  };

  const triggerDownloadSimulation = () => {
    setDownloadSuccess(true);
    
    // Create element to triggers simple dummy download
    const element = document.createElement("a");
    const file = new Blob([JSON.stringify({
      name: "Inam Ali Soomro",
      role: "Co-Founder & CTO",
      email: "hello@inam.dev",
      skills: ["React", "TypeScript", "D3.js", "WebAssembly", "Node.js", "GraphQL", "Next.js"],
      statement: "I specialize in building performance-driven web interfaces with standard architectural precision."
    }, null, 2)], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "inam_ali_soomro_metrics.json";
    document.body.appendChild(element);
    element.click();
    
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 4000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black cursor-pointer"
        ></motion.div>

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 210 }}
          className="relative bg-[#0E0E0E]/80 backdrop-blur-md w-full max-w-4xl border border-border-base p-6 md:p-10 z-10 print:p-0 print:border-0 overflow-y-auto max-h-[90vh]"
        >
          {/* Top Control Bar (Hidden in Print) */}
          <div className="flex items-center justify-between border-b border-border-base pb-6 mb-8 print:hidden select-none">
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-text-secondary" />
              <span className="font-mono text-xs tracking-widest text-text-secondary">SYSTEM_RESUME_v4.COM</span>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={triggerPrint}
                className="font-mono text-[10px] tracking-wider border border-border-base hover:border-text-primary px-3.5 py-2 hover:bg-white hover:text-black transition-all rounded-none flex items-center gap-2 cursor-pointer"
                title="Print Resume"
              >
                <Printer size={12} />
                PRINT SHEET
              </button>
              
              <button
                onClick={triggerDownloadSimulation}
                className="font-mono text-[10px] tracking-wider border border-border-base hover:border-text-primary px-3.5 py-2 hover:bg-white hover:text-black transition-all rounded-none flex items-center gap-2 cursor-pointer"
              >
                <Download size={12} />
                {downloadSuccess ? "DOWNLOADED vCARD" : "METRICS.JSON"}
              </button>

              <button
                onClick={onClose}
                className="w-9 h-9 border border-border-base hover:border-white text-text-secondary hover:text-white flex items-center justify-center transition-all duration-300 rounded-none cursor-pointer"
                aria-label="Close resume screen"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Printable Resume Canvas Block */}
          <div className="bg-[#0A0A0A]/60 backdrop-blur-xs border border-border-base/50 p-6 md:p-12 space-y-8 select-text text-text-primary h-full">
            {/* Header: Name and Contact info */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-border-base pb-8">
              <div>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-white mb-2 uppercase">Inam Ali Soomro</h1>
                <p className="font-mono text-xs text-text-secondary tracking-[0.2em] font-medium uppercase">Co-Founder & Chief Technology Officer</p>
              </div>
              <div className="font-mono text-xs text-text-secondary space-y-1 md:text-right">
                <p>EMAIL: hello@inam.dev</p>
                <p>GITHUB: github.com/inamalisoomro</p>
                <p>LINKEDIN: linkedin.com/in/inamalisoomro</p>
                <p>LOCATION: REMOTE (UTC)</p>
              </div>
            </div>

            {/* Core statement */}
            <div className="space-y-2">
              <h2 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase select-none">// EXECUTIVE INTENT</h2>
              <p className="font-sans text-sm md:text-base text-text-primary font-light leading-relaxed">
                Systems architect focused on engineering minimalist, lightning-fast digital pipelines and responsive browser matrices. Over 7 years of deep layout development, optimizing client assemblies, scaling developer performance quotas, and compiling low-overhead client software.
              </p>
            </div>

            {/* Experience timeline info */}
            <div className="space-y-6">
              <h2 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase select-none">// DETAILED HISTORY</h2>
              
              <div className="space-y-6">
                <div className="border-l border-border-base pl-6 relative space-y-2">
                  <div className="absolute top-1.5 -left-[4px] w-2 h-2 bg-white rounded-none"></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-display text-sm font-bold text-white uppercase">CO-FOUNDER & CTO</h3>
                    <span className="font-mono text-[11px] text-text-secondary tracking-wider">INBYOTECH | 2023 - PRESENT</span>
                  </div>
                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    Lead full engineering architecture directions across 3 product branches. Coordinate and manage developer standard mandates, reducing layout latency and optimizing canvas rendering modules by 50%.
                  </p>
                </div>

                <div className="border-l border-border-base pl-6 relative space-y-2">
                  <div className="absolute top-1.5 -left-[4px] w-2 h-2 bg-text-secondary rounded-none"></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-display text-sm font-bold text-white uppercase">SENIOR FULLSTACK ENGINEER</h3>
                    <span className="font-mono text-[11px] text-text-secondary tracking-wider">ARCH_LABS | 2021 - 2023</span>
                  </div>
                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    Built and scaled globally shared responsive design engines used by over 100 internal developers. Achieved 42% bundle-size savings and designed modular pipelines for secure micro-app rendering.
                  </p>
                </div>

                <div className="border-l border-border-base pl-6 relative space-y-2">
                  <div className="absolute top-1.5 -left-[4px] w-2 h-2 bg-text-secondary rounded-none"></div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-display text-sm font-bold text-white uppercase">INTERFACE DEVELOPER</h3>
                    <span className="font-mono text-[11px] text-text-secondary tracking-wider">VOID_SYSTEMS | 2019 - 2021</span>
                  </div>
                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    Authored accessible, semantic keyboard-driven layout networks achieving WCAG AA standards. Built responsive grid matrices, reducing production user regression scores by 18%.
                  </p>
                </div>
              </div>
            </div>

            {/* Technical skills grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border-base pt-8">
              <div className="space-y-3">
                <h3 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase select-none">// PLATFORM LANGUAGES</h3>
                <div className="flex flex-wrap gap-2">
                  {["TypeScript", "Rust", "JavaScript (ES6+)", "HTML5 / CSS3", "GraphQL", "Bash CLI"].map((skill) => (
                    <span key={skill} className="font-sans text-xs bg-surface-base border border-border-base px-2.5 py-1 text-text-primary rounded-none">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase select-none">// CORE MATRIX FRAMEWORKS</h3>
                <div className="flex flex-wrap gap-2">
                  {["React", "Vite Engine", "Next.js", "D3.js Visualization", "WebAssembly", "Express Server", "Node.js"].map((skill) => (
                    <span key={skill} className="font-sans text-xs bg-surface-base border border-border-base px-2.5 py-1 text-text-primary rounded-none">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Footer metadata info */}
            <div className="border-t border-border-base/40 pt-6 flex justify-between font-mono text-[9px] text-text-secondary select-none">
              <p>SECURE VERIFICATION HASH: MD5_7A88B309CD</p>
              <p>REVISION DATE: 2026.06.05</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
