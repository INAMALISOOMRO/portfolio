/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import avatarImg from "../assets/images/developer_avatar_1780664946641.png";

export default function About() {
  const skills = {
    languages: [
      { name: "JavaScript", level: 95, color: "bg-amber-400", glow: "shadow-amber-400/20" },
      { name: "Java", level: 85, color: "bg-red-600", glow: "shadow-red-600/20" },
      { name: "C Language", level: 80, color: "bg-blue-600", glow: "shadow-blue-600/20" },
      { name: "HTML / CSS", level: 95, color: "bg-orange-500", glow: "shadow-orange-500/20" }
    ],
    frameworks: [
      { name: "React", level: 92, color: "bg-sky-400", glow: "shadow-sky-400/20" },
      { name: "Next.js", level: 88, color: "bg-neutral-200", glow: "shadow-neutral-200/20" },
      { name: "Electron.js", level: 80, color: "bg-teal-500", glow: "shadow-teal-500/20" }
    ],
    tools: [
      { name: "MySQL Database", level: 85, color: "bg-cyan-600", glow: "shadow-cyan-600/20" },
      { name: "Problem Solving", level: 90, color: "bg-emerald-500", glow: "shadow-emerald-500/20" },
      { name: "Git / GitHub", level: 88, color: "bg-orange-600", glow: "shadow-orange-600/20" }
    ]
  };

  return (
    <section 
      id="about" 
      className="py-12 md:py-20 max-w-7xl mx-auto px-6 relative select-none"
    >
      {/* Portrait + Bio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Portrait Sketch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div className="relative border border-border-base p-6 bg-surface-base/35 backdrop-blur-sm w-full max-w-[400px] aspect-square group">
            {/* Absolute accent corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white"></div>
            
            {/* Inner border container */}
            <div className="relative w-full h-full border border-border-base bg-[#0A0A0A] overflow-hidden flex items-center justify-center">
              <img
                src={avatarImg}
                alt="Inam Ali Soomro Sketch Portrait"
                className="w-full h-full object-cover filter grayscale contrast-125 saturate-0 group-hover:scale-105 duration-700 transition-transform"
                referrerPolicy="no-referrer"
              />
              {/* Scanline overlay effect for tech look */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none"></div>
            </div>
            
            {/* Badge */}
            <div className="absolute -bottom-3 right-8 bg-[#0A0A0A] border border-border-base px-3 py-1 font-mono text-[9px] text-text-secondary tracking-widest uppercase">
              PORTRAIT_01.RAW
            </div>
          </div>
        </motion.div>

        {/* Right Column: Bio */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start justify-center"
        >
          <div className="font-mono text-xs text-text-secondary tracking-[0.25em] uppercase mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-white block"></span>
            ABOUT ME
          </div>

          <div className="space-y-4 text-text-primary text-sm leading-relaxed font-light select-text">
            <p>
              Hi, I'm Inam Ali Soomro, a Computer Science student and passionate Web Developer from Pakistan. I enjoy building modern websites, software solutions, and digital experiences that solve real-world problems.
            </p>
            <p>
              Currently pursuing a Bachelor's degree in Computer Science, I have experience working with technologies such as C, Java, HTML, CSS, JavaScript, React, Next.js, Electron.js, and MySQL. Alongside my studies, I have gained valuable professional experience working in the healthcare sector, where I developed strong communication, problem-solving, and organizational skills.
            </p>
            <p>
              I am deeply interested in software development, web technologies, artificial intelligence, and entrepreneurship. My goal is to contribute to the growth of the technology industry by creating innovative products and solutions that make a positive impact.
            </p>
            <p>
              I believe in continuous learning, discipline, and hard work. Whether I'm developing a website, working on a software project, or exploring new technologies, I always strive to improve my skills and deliver high-quality results.
            </p>
          </div>

          {/* Structured core values */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full border-t border-border-base pt-6 text-left">
            <div>
              <div className="font-mono text-[9px] text-text-secondary tracking-widest uppercase mb-1">// CORE CAPABILITIES</div>
              <p className="font-sans text-xs text-text-primary font-normal leading-normal">
                Web Development, Frontend Development, Problem Solving, Database Management, UI/UX Design, Software Development, Team Collaboration, and Project Management.
              </p>
            </div>
            <div>
              <div className="font-mono text-[9px] text-text-secondary tracking-widest uppercase mb-1">// MISSION DIRECTIVE</div>
              <p className="font-sans text-xs text-text-primary font-normal leading-normal">
                To build innovative technology solutions, help businesses grow through digital transformation, and contribute to the future of the tech industry.
              </p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Languages & Technologies Matrix Grid */}
      <div className="mt-24 border-t border-border-base/50 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-text-secondary tracking-[0.25em] uppercase mb-12 flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 bg-white block"></span>
          LANGUAGES & CORE MATRIX
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Programming Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase border-b border-border-base/30 pb-3">// 01. PROGRAMMING LANGUAGES</h3>
            <div className="space-y-5">
              {skills.languages.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-sans text-text-primary font-light">{skill.name}</span>
                    <span className="font-mono text-text-secondary text-[10px]">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/[0.03] border border-border-base/40 relative">
                    <div 
                      className={`h-full ${skill.color} shadow-sm ${skill.glow} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Frameworks & Libraries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase border-b border-border-base/30 pb-3">// 02. FRAMEWORKS & RUNTIMES</h3>
            <div className="space-y-5">
              {skills.frameworks.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-sans text-text-primary font-light">{skill.name}</span>
                    <span className="font-mono text-text-secondary text-[10px]">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/[0.03] border border-border-base/40 relative">
                    <div 
                      className={`h-full ${skill.color} shadow-sm ${skill.glow} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 3: Tools & Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase border-b border-border-base/30 pb-3">// 03. TOOLS, APIS & ARCHITECTURES</h3>
            <div className="space-y-5">
              {skills.tools.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-sans text-text-primary font-light">{skill.name}</span>
                    <span className="font-mono text-text-secondary text-[10px]">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/[0.03] border border-border-base/40 relative">
                    <div 
                      className={`h-full ${skill.color} shadow-sm ${skill.glow} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
