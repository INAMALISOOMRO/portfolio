/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Project } from "../types";
import { X, Play, RefreshCw, Layers, Database, ArrowRight, Github, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Clear logs when project changes
  useEffect(() => {
    if (project) {
      setConsoleLogs([
        `SYSTEM CORE v2.4.9 INITIALIZED`,
        `READY FOR INPUT SIGNAL DECODERS...`,
        `CLICK [EXECUTE REALTIME PIPELINE] TO STREAM LOGS`
      ]);
      setIsRunning(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }, [project]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Scroll to bottom of terminal
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [consoleLogs]);

  if (!project) return null;

  // Generate real technical logs based on project context
  const runDiagnostic = () => {
    if (isRunning) {
      setIsRunning(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
      setConsoleLogs((prev) => [...prev, `\n>> OPERATION HALTED BY USER SIGNALS.`, `>> STREAM TERMINATED.`]);
      return;
    }

    setIsRunning(true);
    setConsoleLogs((prev) => [
      ...prev,
      `\n>> EXECUTING PIPELINE CONNECTIVITY DIAGNOSTICS...`,
      `>> RESOLVING SHARED BUFFER MATRIX SECTIONS...`
    ]);

    let logCounter = 0;
    const projectLogs = getLogsForProject(project.id);

    intervalRef.current = setInterval(() => {
      if (logCounter >= projectLogs.length) {
        setConsoleLogs((prev) => [
          ...prev,
          `\n>> DIAGNOSTIC RUN COMPLETED SUCCESSFULLY. STATUS: NOMINAL (0 ERRORS).`,
          `>> STREAM COMPLETED.`
        ]);
        setIsRunning(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
        return;
      }

      setConsoleLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${projectLogs[logCounter]}`]);
      logCounter++;
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end select-none">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#000000] cursor-pointer"
        ></motion.div>

        {/* Drawer content panel */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 220 }}
          className="relative bg-[#0E0E0E]/80 backdrop-blur-md w-full max-w-2xl h-full border-l border-border-base flex flex-col justify-between z-10 shadow-2xl overflow-y-auto"
        >
          {/* Header block */}
          <div className="border-b border-border-base p-6 md:p-8 flex items-center justify-between sticky top-0 bg-[#0E0E0E]/90 backdrop-blur-md z-10">
            <div>
              <p className="font-mono text-[9px] text-text-secondary tracking-widest uppercase mb-1">
                {project.number}
              </p>
              <h3 className="font-display text-2xl font-black text-white tracking-tight">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 border border-border-base hover:border-white text-text-secondary hover:text-white flex items-center justify-center transition-all duration-300 rounded-none cursor-pointer"
              aria-label="Close drawer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Core Body Container */}
          <div className="flex-1 p-6 md:p-8 space-y-8 select-text">
            {/* Overview description */}
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase">
                / DESCRIPTION
              </h4>
              <p className="font-sans text-sm md:text-base text-text-primary font-light leading-relaxed">
                {project.extendedDescription}
              </p>
            </div>

            {/* Architecture Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-b border-border-base py-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10px] text-text-secondary tracking-wider">
                  <Layers size={11} />
                  <span>ARCHITECTURE LAYOUT</span>
                </div>
                <p className="font-sans text-xs text-text-primary font-light leading-relaxed">
                  {project.systemSpecs.architecture}
                </p>
              </div>
              <div className="space-y-3 border-t md:border-t-0 md:border-l border-border-base/40 pt-6 md:pt-0 md:pl-6">
                <div className="flex items-center gap-2 font-mono text-[10px] text-text-secondary tracking-wider">
                  <Database size={11} />
                  <span>MEASURED CAPACITY</span>
                </div>
                <div className="space-y-1">
                  <p className="font-sans text-xs text-text-secondary font-light">
                    Throughput: <span className="text-text-primary font-mono font-medium">{project.systemSpecs.throughput}</span>
                  </p>
                  <p className="font-sans text-xs text-text-secondary font-light">
                    Latency index: <span className="text-text-primary font-mono font-medium">{project.systemSpecs.latency}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Live Interactive Terminal Simulator block */}
            <div className="space-y-4 select-none">
              <div className="flex items-center justify-between">
                <h4 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  LIVE RUNTIME MONITOR
                </h4>
                
                <button
                  onClick={runDiagnostic}
                  className={`font-mono text-[9px] tracking-wider border px-3 py-1 bg-transparent transition-all duration-300 rounded-none flex items-center gap-2 cursor-pointer ${
                    isRunning 
                    ? "border-red-500/60 text-red-400 hover:bg-red-950/20" 
                    : "border-border-base text-text-primary hover:border-white hover:bg-white hover:text-black"
                  }`}
                >
                  {isRunning ? (
                    <>
                      <RefreshCw size={10} className="animate-spin" />
                      HALT OPERATION
                    </>
                  ) : (
                    <>
                      <Play size={10} />
                      EXECUTE PIPELINE
                    </>
                  )}
                </button>
              </div>

              {/* Terminal Screen */}
              <div className="bg-[#040404] border border-border-base p-4 font-mono text-xs text-neutral-400 h-[220px] overflow-y-auto flex flex-col gap-1.5 scrollbar-thin scroll-smooth select-text">
                {consoleLogs.map((log, lidx) => (
                  <div key={lidx} className="whitespace-pre-wrap leading-relaxed select-all">
                    {log.startsWith(">>") || log.startsWith("[") ? (
                      log
                    ) : (
                      <span className="text-emerald-500">{log}</span>
                    )}
                  </div>
                ))}
                <div ref={logEndRef}></div>
              </div>
            </div>

            {/* Sample Payload Specs */}
            <div className="space-y-4">
              <h4 className="font-mono text-[10px] text-text-secondary tracking-[0.2em] uppercase">
                / SAMPLE DATA DATASET
              </h4>
              <div className="bg-[#080808] border border-border-base p-4 overflow-x-auto">
                <pre className="font-mono text-xs text-neutral-300 select-all leading-normal whitespace-pre">
                  {project.systemSpecs.payloadSample}
                </pre>
              </div>
            </div>
          </div>

          {/* Footer controls */}
          <div className="border-t border-border-base p-6 bg-[#0B0B0B]/90 backdrop-blur-md flex flex-col sm:flex-row gap-4 justify-between items-center select-none">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="font-mono text-[10px] text-text-secondary border border-border-base/50 px-2 py-0.5 rounded-none"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-text-secondary hover:text-text-primary uppercase flex items-center gap-1.5 transition-colors border border-border-base px-3 py-1.5 hover:border-text-primary"
                >
                  <Github size={11} /> SOURCE
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-text-secondary hover:text-text-primary uppercase flex items-center gap-1.5 transition-colors border border-border-base px-3 py-1.5 hover:border-text-primary"
                >
                  <ExternalLink size={11} /> LIVE DEMO
                </a>
              )}
              <a
                href="#/contact"
                onClick={(e) => {
                  onClose();
                }}
                className="font-mono text-[10px] text-text-primary uppercase flex items-center gap-1.5 hover:underline"
              >
                DISCUSS <ArrowRight size={11} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Data helper for producing simulated runtime logging lists for each project
function getLogsForProject(id: string): string[] {
  switch (id) {
    case "system-x":
      return [
        "POLLING PACKET STREAMS ON PORT 3000...",
        "CONNECTING TO TELEMETRY FEED HFT_TELEMETRY_MAIN [OK]",
        "INBOUND BANDWIDTH MEASURED AT: 312 MB/S",
        "SYNCING CANVAS NODE PLOTS OVER D3 DATA ARRAY",
        "UPDATING GRAPHIC BUFFER FRAMES: 120 FPS NOMINAL",
        "TICK: TRADINGS_MATCHED = [ID: #81832] RTT: 11us",
        "RESOLVING SYSTEM LOAD FACTOR: 0.141",
        "GARBAGE COLLECTOR COMPRESSION APPLIED SUCCESSFULLY."
      ];
    case "void-os":
      return [
        "ESTABLISHING SECURE WEB INTERFACE CONNECTIVITY...",
        "INDEXING MARKDOWN FILE DIRECTORY: /docs/v2 [OK]",
        "GENERATING GRAPHQL DYNAMIC QUERIES ON SCHEMAS",
        "RESOLVING ABSTRACT SYNTAX PARSER TREE COMPRESSIONS",
        "COMPILING STATIC MARKDOWN BLOCK HASH CODES",
        "DEPLOYING STATIC NODES TO WORKER SERVERS...",
        "SYNCING SITEMAP HIERARCHY ARRAY IN SECURE DATA POOL",
        "PROCESS RESOLVED: STATIC BUNDLE CACHED AT CDN EDGE."
      ];
    case "proto-core":
      return [
        "COMPILING RUST SOURCE INTO WASM LINEAR ARRAY...",
        "WASM ALLOCATOR SECTOR: ALLOCATING 2048 KB MEMORY",
        "LINKING CAROUSEL VECTOR PHYSICS COORDINATES",
        "RUNNING CONSTANT VELOCITY SOLVER OVER 14,000 NODES",
        "SHARED MEMORY LOCK ACHIEVED ON TRIPLE REBOUT BUFFER",
        "SOLVING ROTATIONAL CONSTRAINTS IN WebAssembly CORE",
        "POSTING DRAW VECTORS TO DOM RENDER STREAM ARRAY",
        "PERFORMANCE MARGIN RATIO SET: 8.3ms SPENT (NIL OVERRUNS)"
      ];
    default:
      return [
        "INITIALIZING MOCK CONSOLE CONTROLLER ENGINE...",
        "CHECKING HARDWARE PORTS AND SYSTEM CORE INDEX [OK]",
        "STANDBY FOR REMOTE USER TRIGGERS OR MESSAGE DISPATCH"
      ];
  }
}
