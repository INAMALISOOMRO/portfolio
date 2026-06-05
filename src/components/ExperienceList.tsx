/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { EXPERIENCES } from "../data";
import { ChevronDown, ChevronUp, Briefcase } from "lucide-react";
import { motion } from "motion/react";

export default function ExperienceList() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section 
      id="experience" 
      className="py-12 md:py-20 max-w-7xl mx-auto px-6 relative select-none"
    >
      {/* Header matching screenshot design */}
      <div className="flex flex-col items-start mb-16">
        <h2 className="font-display text-2xl font-black tracking-widest text-white uppercase relative pb-2 select-all">
          EXPERIENCE
          <span className="absolute bottom-0 left-0 w-12 h-[2px] bg-white"></span>
        </h2>
      </div>

      {/* Chronological Grid Table */}
      <div className="space-y-0 select-text">
        {EXPERIENCES.map((exp, idx) => (
          <div 
            key={idx}
            className={`group border-b border-border-base py-8 md:py-10 transition-colors duration-300 ${
              expandedIndex === idx ? "bg-surface-base/30 px-4 md:px-6 border-l border-white" : "hover:bg-surface-base/10"
            }`}
          >
            <div 
              onClick={() => toggleExpand(idx)}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start cursor-pointer select-none"
            >
              {/* Period Column */}
              <div className="md:col-span-3">
                <p className="font-mono text-xs md:text-sm text-text-secondary tracking-widest font-normal uppercase">
                  {exp.period}
                </p>
              </div>

              {/* Role & Company Column */}
              <div className="md:col-span-8 space-y-3">
                <h3 className="font-display text-base md:text-lg font-bold text-white tracking-wide uppercase group-hover:text-white transition-colors">
                  {exp.role} — <span className="text-text-secondary font-light">{exp.company}</span>
                </h3>
                <p className="font-sans text-sm text-text-secondary font-light leading-relaxed select-text md:max-w-3xl">
                  {exp.description}
                </p>
              </div>

              {/* Expansion trigger action */}
              <div className="md:col-span-1 flex justify-end items-center h-full pt-1">
                <div className="w-8 h-8 border border-border-base hover:border-text-primary flex items-center justify-center transition-all duration-300 rounded-none bg-[#090909]">
                  {expandedIndex === idx ? (
                    <ChevronUp size={14} className="text-text-primary" />
                  ) : (
                    <ChevronDown size={14} className="text-text-secondary group-hover:text-text-primary" />
                  )}
                </div>
              </div>
            </div>

            {/* Expanded details (Key Achievements) */}
            {expandedIndex === idx && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6 pt-6 border-t border-border-base/40"
              >
                <div className="hidden md:block md:col-span-3">
                  <span className="font-mono text-[9px] text-text-secondary tracking-[0.2em] uppercase flex items-center gap-1.5">
                    <Briefcase size={10} />
                    KEY_METRICS.TS
                  </span>
                </div>
                
                <div className="md:col-span-9 space-y-4">
                  <div className="font-mono text-[10px] text-text-secondary tracking-widest uppercase mb-2">
                    // KEY ACCOMPLISHMENTS AND ENGINEERING OBJECTIVES:
                  </div>
                  <ul className="space-y-3 list-none">
                    {exp.keyAchievements.map((ach, aidx) => (
                      <li key={aidx} className="flex items-start gap-3 select-text">
                        <span className="font-mono text-xs text-text-primary mt-1 select-none">{"->"}</span>
                        <p className="font-sans text-xs md:text-sm text-text-primary font-light leading-relaxed">
                          {ach}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
