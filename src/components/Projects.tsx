/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { Plus, Terminal, Cpu, Layers, Github, ExternalLink } from "lucide-react";

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case "system-x":
        return <Terminal size={14} className="text-text-secondary" />;
      case "void-os":
        return <Cpu size={14} className="text-text-secondary" />;
      case "proto-core":
        return <Layers size={14} className="text-text-secondary" />;
      default:
        return <Terminal size={14} className="text-text-secondary" />;
    }
  };

  return (
    <section 
      id="projects" 
      className="py-12 md:py-20 max-w-7xl mx-auto px-6 relative select-none"
    >
      {/* Title block matching the screenshot */}
      <div className="flex flex-col items-start mb-16">
        <h2 className="font-display text-2xl font-black tracking-widest text-white uppercase relative pb-2 select-all">
          PROJECTS
          <span className="absolute bottom-0 left-0 w-12 h-[2px] bg-white"></span>
        </h2>
      </div>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
            onClick={() => onSelectProject(project)}
            className="group relative border border-border-base bg-[#0E0E0E]/40 backdrop-blur-xs hover:bg-[#0E0E0E]/80 p-8 transition-all duration-500 cursor-pointer flex flex-col justify-between aspect-[3/4] select-none hover:border-text-primary h-full"
          >
            {/* Top Row: Meta info and Technical Icon */}
            <div>
              <div className="flex items-center justify-between mb-12">
                <span className="font-mono text-[10px] text-text-secondary tracking-widest uppercase">
                  {project.number}
                </span>
                <span className="opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                  {getIcon(project.id)}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-4">
                <h3 className="font-display text-[22px] font-bold tracking-tight text-white group-hover:pl-2 transition-all duration-300">
                  {project.title}
                </h3>
                <p className="font-sans text-sm text-text-secondary font-light leading-relaxed select-text">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Bottom Row: Tech Chips and Action Button */}
            <div className="mt-8 border-t border-border-base/40 pt-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="font-mono text-[10px] tracking-wider text-text-primary border border-border-base px-2.5 py-1 rounded-none bg-transparent group-hover:border-text-secondary/60 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Actions Group */}
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-6.5 h-6.5 border border-border-base hover:border-text-primary flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                      title="GitHub Repository"
                    >
                      <Github size={11} />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-6.5 h-6.5 border border-border-base hover:border-text-primary flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                      title="Live Demo"
                    >
                      <ExternalLink size={11} />
                    </a>
                  )}
                  
                  {/* Micro Expand Icon */}
                  <div className="w-6.5 h-6.5 border border-border-base flex items-center justify-center group-hover:border-text-primary group-hover:rotate-90 transition-all duration-300">
                    <Plus size={10} className="text-text-secondary group-hover:text-text-primary" />
                  </div>
                </div>
              </div>
            </div>

            {/* Aesthetic outline grid lines for hover depth */}
            <div className="absolute top-0 right-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></div>
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
