/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ProjectDrawer from "./components/ProjectDrawer";
import ExperienceList from "./components/ExperienceList";
import Connect from "./components/Connect";
import ResumeModal from "./components/ResumeModal";
import ContactModal from "./components/ContactModal";
import SpaceBackground from "./components/SpaceBackground";
import { Project } from "./types";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  // Navigation & Interactive states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  
  // Custom client-side Hash Router
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const hash = window.location.hash;
    if (!hash) return "/";
    return hash.replace("#", "") || "/";
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const route = hash ? hash.replace("#", "") : "/";
      setCurrentRoute(route || "/");
      // Scroll to top on route change for clean page view
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProjectDrawer = () => {
    setSelectedProject(null);
  };

  const handleOpenResume = () => {
    setResumeOpen(true);
  };

  const handleCloseResume = () => {
    setResumeOpen(false);
  };

  const handleOpenContact = () => {
    setContactOpen(true);
  };

  const handleCloseContact = () => {
    setContactOpen(false);
  };

  const renderActivePage = () => {
    switch (currentRoute) {
      case "/":
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pt-20"
          >
            <Hero onViewWorkClick={() => { window.location.hash = "#/projects"; }} />
          </motion.div>
        );
      case "/about":
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pt-20"
          >
            <About />
          </motion.div>
        );
      case "/projects":
        return (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pt-20"
          >
            <Projects onSelectProject={handleSelectProject} />
          </motion.div>
        );
      case "/experience":
        return (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pt-20"
          >
            <ExperienceList />
          </motion.div>
        );
      case "/contact":
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pt-20"
          >
            <Connect onOpenContact={handleOpenContact} />
          </motion.div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[70vh] font-mono text-xs text-text-secondary uppercase">
            <span>404 // SIGNAL NOT RESOLVED</span>
            <button 
              onClick={() => { window.location.hash = "#/"; }}
              className="mt-4 border border-border-base hover:border-white px-4 py-2 hover:bg-white hover:text-black transition-all"
            >
              RETURN TO BASE
            </button>
          </div>
        );
    }
  };

  return (
    <div className="bg-transparent min-h-screen text-text-primary flex flex-col font-sans selection:bg-white selection:text-black relative">
      {/* Animated Space Background */}
      <SpaceBackground />
      
      {/* Header coordinates menu */}
      <Header 
        onOpenResume={handleOpenResume} 
        onOpenContact={handleOpenContact} 
        currentRoute={currentRoute}
      />

      {/* Main Sections Body */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderActivePage()}
        </AnimatePresence>
      </main>

      {/* Side-Drawer Details Panel (Project details slider) */}
      <ProjectDrawer 
        project={selectedProject} 
        onClose={handleCloseProjectDrawer} 
      />

      {/* Modal view: Dedicated technical resume sheet */}
      <ResumeModal 
        isOpen={resumeOpen} 
        onClose={handleCloseResume} 
      />

      {/* Modal view: Outbound SMTP message packet sender */}
      <ContactModal 
        isOpen={contactOpen} 
        onClose={handleCloseContact} 
      />

    </div>
  );
}
