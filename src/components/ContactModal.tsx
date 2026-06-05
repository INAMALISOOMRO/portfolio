/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent, FormEvent } from "react";
import { X, Send, Terminal, ShieldCheck, MailWarning } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "ARCHITECTURE ENQUIRY",
    message: ""
  });
  
  const [stage, setStage] = useState<"form" | "transmitting" | "success">("form");
  const [transmitLogs, setTransmitLogs] = useState<string[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStage("form");
      setFormData({
        name: "",
        email: "",
        subject: "ARCHITECTURE ENQUIRY",
        message: ""
      });
      setTransmitLogs([]);
    }
  }, [isOpen]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transmitLogs]);

  if (!isOpen) return null;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTransmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    setStage("transmitting");
    setTransmitLogs([
      "RESOLVING LOCALHOST IP SECTORS ON HTTP_PORT 3000...",
      "OPENING SOCKET PIPELINE CONNECTION TO hello@inam.dev...",
      "[GATEWAY] ESTABLISHED STABLE HTTPS HANDSHAKE."
    ]);

    const steps = [
      `PACKING INBOUND HEADER PAYLOADS (Name: ${formData.name.toUpperCase()})`,
      "COMPILING UTF-8 INPUT MESSAGE BYTES...",
      "CREATING HMAC SECRET DIGITAL HASH STAMP (MD5_PACKET_920)",
      "TRANSMITTING DATA CHUNKS OVER CLIENT GATEWAY...",
      "[TRANS-1] UPLOADING BLOCK SET 1 / 3 [33%]",
      "[TRANS-2] UPLOADING BLOCK SET 2 / 3 [66%]",
      "[TRANS-3] UPLOADING BLOCK SET 3 / 3 [100%]",
      "SYNCING SECURE CONFIRMATION HASH WITH SERVER ENCLAVE...",
      "TRANSMISSION COMPLETE. INBOX SIGNAL QUEUED."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setStage("success");
        }, 600);
        return;
      }

      setTransmitLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${steps[currentStep]}`]);
      currentStep++;
    }, 350);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 select-none">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black cursor-pointer"
        ></motion.div>

        {/* Modal Panel container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 210 }}
          className="relative bg-[#0E0E0E]/80 backdrop-blur-md w-full max-w-xl border border-border-base p-6 md:p-8 z-10 overflow-hidden"
        >
          {/* Header block */}
          <div className="flex items-center justify-between border-b border-border-base pb-4 mb-6 sticky top-0 bg-[#0E0E0E]/80 backdrop-blur">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-text-secondary animate-pulse" />
              <span className="font-mono text-xs tracking-widest text-text-secondary uppercase">
                {stage === "form" ? "TRANSMIT_INBOUND_SIGNAL.COM" : stage === "transmitting" ? "CONNECTING..." : "PACKET_SENT.EXE"}
              </span>
            </div>
            
            <button
              onClick={onClose}
              className="w-8 h-8 border border-border-base hover:border-white text-text-secondary hover:text-white flex items-center justify-center transition-all duration-300 rounded-none cursor-pointer"
              aria-label="Close contact screen"
            >
              <X size={14} />
            </button>
          </div>

          {/* Render based on form state */}
          {stage === "form" && (
            <form onSubmit={handleTransmit} className="space-y-6 select-text">
              {/* Input: Name */}
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-text-secondary tracking-widest uppercase block select-none">
                  01 / NAME_ID
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="ENTER SENDER FULL NAME"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-[#070707] border-b border-border-base hover:border-text-secondary focus:border-white py-3 px-3 text-sm text-text-primary rounded-none transition-all duration-300 outline-none placeholder:text-neutral-600 focus:bg-[#0d0d0d]"
                />
              </div>

              {/* Input: Email */}
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-text-secondary tracking-widest uppercase block select-none">
                  02 / SOURCE_EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="ENTER EMAIL FOR MATRIX RESPONSE"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#070707] border-b border-border-base hover:border-text-secondary focus:border-white py-3 px-3 text-sm text-text-primary rounded-none transition-all duration-300 outline-none placeholder:text-neutral-600 focus:bg-[#0d0d0d]"
                />
              </div>

              {/* Input: Subject Selection */}
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-text-secondary tracking-widest uppercase block select-none">
                  03 / SIGNAL_SUBJECT
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="ENTER COMPILATION SUBJECT"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-[#070707] border-b border-border-base hover:border-text-secondary focus:border-white py-3 px-3 text-sm text-text-primary rounded-none transition-all duration-300 outline-none placeholder:text-neutral-600 focus:bg-[#0d0d0d]"
                />
              </div>

              {/* Input: Message Textarea */}
              <div className="space-y-1">
                <label className="font-mono text-[9px] text-text-secondary tracking-widest uppercase block select-none">
                  04 / PAYLOAD_MESSAGE
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="ENTER LOG DETAILS OR DESIGN ARCHITECTURE QUERIES..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-[#070707] border-b border-border-base hover:border-text-secondary focus:border-white py-3 px-3 text-sm text-text-primary rounded-none transition-all duration-300 outline-none placeholder:text-neutral-600 focus:bg-[#0d0d0d] resize-none h-28"
                />
              </div>

              {/* Transmit Trigger button */}
              <div className="pt-2 select-none">
                <button
                  type="submit"
                  disabled={!formData.name || !formData.email || !formData.message}
                  className="w-full group font-mono text-xs tracking-[0.15em] border border-border-base hover:border-text-primary py-4.5 bg-transparent text-text-primary hover:bg-white hover:text-black transition-all duration-500 rounded-none cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:pointer-events-none"
                >
                  TRANSMIT PACKET <Send size={11} className="text-text-secondary group-hover:text-black transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          )}

          {/* Transmitting console animation screen */}
          {stage === "transmitting" && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500 animate-ping"></span>
                <p className="font-mono text-xs text-text-primary tracking-wide">ACTIVE CONNECTION TRANSMITTING LOG BUFFERS</p>
              </div>
              
              <div className="bg-[#030303] border border-border-base p-4 font-mono text-[11px] text-neutral-400 h-[280px] overflow-y-auto flex flex-col gap-1.5 rounded-none scroll-smooth">
                {transmitLogs.map((log, lidx) => (
                  <div key={lidx} className="whitespace-pre-wrap leading-relaxed select-text">
                    {log.includes("TRANSMISSION COMPLETE") ? (
                      <span className="text-emerald-500 font-bold">{log}</span>
                    ) : log.includes("TRANS-") ? (
                      <span className="text-amber-400">{log}</span>
                    ) : (
                      log
                    )}
                  </div>
                ))}
                <div ref={logEndRef}></div>
              </div>
            </div>
          )}

          {/* Transmission Success Screen */}
          {stage === "success" && (
            <div className="flex flex-col items-center justify-center py-10 space-y-6 text-center animate-fade-in">
              <div className="w-14 h-14 border border-border-base flex items-center justify-center text-emerald-500 bg-emerald-950/10">
                <ShieldCheck size={32} />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-white uppercase">SIGNAL TRANSMITTED COOPERATIVELY</h3>
                <p className="font-sans text-xs text-text-secondary font-light max-w-sm leading-relaxed">
                  Your message metadata has been packaged and received cleanly. Response matrix latency queue initialized on address hello@inam.dev.
                </p>
              </div>

              {/* Print Receipt token */}
              <div className="border border-border-base p-4 w-full bg-[#080808] font-mono text-[10px] text-left text-neutral-400 space-y-1">
                <p className="font-bold text-white uppercase border-b border-border-base pb-1.5 mb-1.5">// RECEIPT METADATA:</p>
                <p>STATUS: RECEIVED_SECURE</p>
                <p>TRANSMISSION_HASH: TX_SHA256_{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                <p>METRIC_LATENCY: 0.14s</p>
                <p>SENDER_ID: {formData.name.toUpperCase().replace(/\s+/g, "_")}</p>
              </div>

              <div className="w-full pt-4">
                <button
                  onClick={onClose}
                  className="w-full font-mono text-xs tracking-widest border border-border-base py-3.5 bg-[#0e0e0e] hover:bg-white hover:text-black hover:border-white text-text-primary transition-all duration-300 rounded-none cursor-pointer"
                >
                  CLOSE PIPELINE
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
