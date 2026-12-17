import { useState, KeyboardEvent, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, ArrowUpRight } from "lucide-react";
import {
  PROFILE,
  FLAGSHIP_PROJECTS,
  EXPERIENCE,
  CERTIFICATIONS,
  SKILL_GROUPS,
} from "@/data/portfolio";

interface Message {
  sender: "user" | "assistant";
  text: string;
  action?: { label: string; link: string } | null;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "assistant",
      text: "Hello! Ask about Muhammad Zain's projects (PowerBI-Bridge, RAG Assistant), experience at TMC & IOAT, Microsoft PL-300 / Google PM certifications, or schedule a call.",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const meetingLink = "https://calendly.com/zaynqureshi4200/new-meeting";

  const getReply = (text: string): Message => {
    const msg = text.toLowerCase().trim();

    if (/^(hi|hello|hey)\b/.test(msg)) {
      return { sender: "assistant", text: "Hello! What would you like to know about Zain's work?" };
    }

    if (/(project|powerbi|rag|mcp|demo)/.test(msg)) {
      const list = FLAGSHIP_PROJECTS.map((p) => `• ${p.title}: ${p.description}`).join("\n\n");
      return {
        sender: "assistant",
        text: `Flagship projects with interactive walkthroughs above:\n\n${list}`,
      };
    }

    if (/(cert|pl-300|google|ibm|hp)/.test(msg)) {
      return {
        sender: "assistant",
        text: CERTIFICATIONS.map((c) => `• ${c.title} (${c.issuer})`).join("\n"),
      };
    }

    if (/(skill|stack|sap|abap|fiori|python|power bi)/.test(msg)) {
      return {
        sender: "assistant",
        text: SKILL_GROUPS.map((g) => `${g.domain}: ${g.items.join(", ")}`).join("\n\n"),
      };
    }

    if (/(experience|work|tmc|ioat|ispr|sco|education|numl)/.test(msg)) {
      return {
        sender: "assistant",
        text: EXPERIENCE.map((e) => `• ${e.organization} — ${e.role} (${e.period})`).join("\n"),
      };
    }

    if (/(meet|schedule|call|book)/.test(msg)) {
      return {
        sender: "assistant",
        text: "You can schedule a meeting directly on Calendly:",
        action: { label: "Schedule a Meeting", link: meetingLink },
      };
    }

    if (/(contact|email|phone|linkedin|github|cv|resume)/.test(msg)) {
      return {
        sender: "assistant",
        text: `Email: ${PROFILE.email}\nPhone: ${PROFILE.phone}\nLocation: ${PROFILE.location}`,
        action: { label: "Open Resume (PDF)", link: PROFILE.cvUrl },
      };
    }

    return {
      sender: "assistant",
      text: "Try asking about projects, SAP/Power BI/AI skills, work experience, certifications, or contact details.",
    };
  };

  const sendMessage = (): void => {
    if (!input.trim()) return;
    const userMsg: Message = { sender: "user", text: input.trim() };
    const reply = getReply(input);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Origin-aware Chat Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-20 right-5 z-40 flex w-80 sm:w-96 flex-col overflow-hidden rounded-xl border border-hairline bg-alabaster shadow-[0_24px_48px_-16px_rgba(21,20,18,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-hairline bg-espresso px-4 py-3 text-alabaster">
              <div>
                <div className="text-sm font-semibold">Portfolio Assistant</div>
                <div className="text-[11px] text-alabaster/65">Ask about projects, SAP, BI &amp; CV</div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-md p-1 text-alabaster/70 hover:bg-white/10 hover:text-alabaster cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs sm:text-sm max-h-80">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-xl px-3.5 py-2.5 leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-inknavy text-alabaster"
                        : "border border-hairline bg-stonewarm text-espresso"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.action && (
                    <a
                      href={msg.action.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 rounded-lg bg-inknavy px-3 py-1.5 text-xs font-semibold text-alabaster hover:bg-inknavy/90 transition-colors"
                    >
                      {msg.action.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-hairline bg-stonewarm/50 p-2.5">
              <input
                autoFocus
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about TMC, PL-300, PowerBI-Bridge..."
                className="flex-1 rounded-lg border border-hairline bg-alabaster px-3 py-2 text-xs text-espresso placeholder:text-[#8A867E] focus:outline-none focus:border-inknavy"
              />
              <button
                type="button"
                onClick={sendMessage}
                aria-label="Send question"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-inknavy text-alabaster hover:bg-inknavy/90 active:scale-[0.96] transition-transform cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom-Right Toggle */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-espresso text-alabaster shadow-lg transition-colors hover:bg-inknavy cursor-pointer"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </motion.button>
    </>
  );
}
