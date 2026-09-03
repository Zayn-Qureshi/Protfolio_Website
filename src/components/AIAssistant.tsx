import React, { useState, KeyboardEvent, useRef, useEffect } from "react";
import { Bot } from "lucide-react"; // Modern AI icon

interface Message {
  sender: "user" | "assistant";
  text: string;
  action?: { label: string; link: string } | null;
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "assistant",
      text: "Hi there 👋! I'm Zain’s AI Assistant. Ask me about his projects, skills, education, or even schedule a meeting!",
    },
  ]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Meeting Link ---
  const meetingLink = "https://calendly.com/zaynqureshi4200/new-meeting";

  const about = `Zain is a highly motivated Computer Science graduate (2025) specializing in Python, AI/ML, and Web Development. 
He builds intelligent, real-time systems integrating deep learning, computer vision, and full-stack engineering.`;

  const skills = {
    programming: ["Python", "Java", "C++", "C#", "JavaScript", "HTML/CSS", "SQL"],
    ai: ["Deep Learning", "YOLO", "OpenCV", "T5 Models", "Model Training", "Hugging Face", "RAG", "Pinecone", "Gemini API"],
    web: ["Full-Stack Development", "REST APIs", "MySQL", "HTML5/CSS3"],
    tools: ["PyCharm", "Visual Studio", "Git/GitHub", "VS Code", "Hugging Face"],
    methods: ["Agile", "Project Management", "QA Principles", "System Design"],
    certifications: ["IBM Skill Build: AI/ML", "HP Life: Data Science", "Agile Management"],
  };

  const projects = {
    "wanderland ai": `A modern voice interface for tourists using Gemini 2.5 Flash Native Audio for ultra-low latency, natural conversation.`,
    "zen assistant": `An AI-powered knowledge assistant using RAG Pipeline to answer questions about uploaded documents.`,
    "techblog": `A sleek, responsive blogging platform built with TypeScript and Tailwind CSS, showcasing modern UI/UX.`,
    "newsdigest": `An AI Article Summarizer using a fine-tuned T5 model and Flask to provide instant news insights.`,
    "leaf wise": `A modern AI-powered plant identification app using Google Gemini to identify plants and provide detailed care guides.`,
    "ai writing assistant": `An AI-powered app that checks grammar and analyzes tone in real time using LanguageTool and HuggingFace.`,
    "rag assistant": `A production-oriented RAG pipeline using Gemini for embeddings/generation and Pinecone for vector storage. Features hybrid search (vector + BM25), cross-encoder re-ranking, semantic caching, auth, rate limiting, and Docker support.`,
  };

  const experience = `Zain completed internships at:
• ISPR (2024) — Contributed to team objectives and improved technical collaboration.
• SCO (2023) — Applied Computer Science principles in professional environments.`;

  const education = `🎓 Bachelor of Computer Science — NUML Rawalpindi (2021–2025)
Focus: AI/ML, Python, Data Science.
🎓 ICS — FG Sir Syed College (2018–2020)
Foundation in Computer Science & Mathematics.`;

  // --- Keywords for fuzzy matching ---
  const keywords = {
    projects: ["project", "projects", "work", "portfolio", "proj"],
    skills: ["skill", "skills", "abilities", "expertise", "skillz"],
    experience: ["experience", "internship", "work history", "exp"],
    education: ["education", "study", "college", "university", "edu"],
    contact: ["contact", "email", "phone", "number", "address", "location", "contct", "linkedin", "github"],
    meeting: ["meeting", "schedule", "book", "call", "meetng", "meet", "shedule"],
    about: ["about", "who", "info"],
    greeting: ["hello", "hi", "hey"],
    smallTalk: ["how are you", "what's up", "how's it going"]
  };

  // --- Fuzzy matching functions ---
  function similarity(s1: string, s2: string): number {
    if (!s1 || !s2) return 0;
    const longer = s1.length > s2.length ? s1 : s2;
    const shorter = s1.length > s2.length ? s2 : s1;
    const longerLength = longer.length;
    if (longerLength === 0) return 1.0;
    return (longerLength - editDistance(longer, shorter)) / longerLength;
  }

  function editDistance(s1: string, s2: string): number {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();
    const costs = new Array(s2.length + 1).fill(0);
    for (let i = 0; i <= s1.length; i++) {
      let lastValue = i;
      for (let j = 0; j <= s2.length; j++) {
        if (i === 0) costs[j] = j;
        else if (j > 0) {
          let newValue = costs[j - 1];
          if (s1[i - 1] !== s2[j - 1])
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
      if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
  }

  function matchesKeyword(input: string, list: string[], threshold = 0.6): boolean {
    return list.some(k => similarity(input, k) >= threshold);
  }

  // --- Main reply function ---
  const getReply = (text: string): Message => {
    const msg = text.toLowerCase().replace(/[?.!]/g, "").trim();

    if (matchesKeyword(msg, keywords.greeting)) return { sender: "assistant", text: "Hello 👋! How can I help you today?" };
    if (matchesKeyword(msg, keywords.smallTalk)) return { sender: "assistant", text: "I’m just a bot 🤖, but ready to help you!" };

    if (matchesKeyword(msg, keywords.projects)) {
      return {
        sender: "assistant",
        text: `Here are some of Zain’s featured projects:\n\n${Object.entries(projects).map(([name, desc]) => `• ${name.toUpperCase()}: ${desc}`).join("\n\n")}`,
      };
    }

    if (matchesKeyword(msg, keywords.skills)) {
      return {
        sender: "assistant",
        text: `Zain’s technical skills:\nProgramming: ${skills.programming.join(", ")}\nAI/ML: ${skills.ai.join(", ")}\nWeb: ${skills.web.join(", ")}\nTools: ${skills.tools.join(", ")}\nCertifications: ${skills.certifications.join(", ")}`,
      };
    }

    if (matchesKeyword(msg, keywords.experience)) return { sender: "assistant", text: experience };
    if (matchesKeyword(msg, keywords.education)) return { sender: "assistant", text: education };
    if (matchesKeyword(msg, keywords.contact)) {
      if (msg.includes("email")) return { sender: "assistant", text: "Email: zaynqureshi4200@gmail.com" };
      if (msg.includes("phone") || msg.includes("number")) return { sender: "assistant", text: "+92 334 5160523" };
      if (msg.includes("address") || msg.includes("location")) return { sender: "assistant", text: "Zain is based in Adyla Road, Rawalpindi, Pakistan 🇵🇰" };
      if (msg.includes("linkedin")) return { sender: "assistant", text: "LinkedIn: https://www.linkedin.com/in/muhammad-zain-b0952a238" };
      if (msg.includes("github")) return { sender: "assistant", text: "GitHub: https://github.com/Zayn-Qureshi" };
    }

    if (matchesKeyword(msg, keywords.meeting)) return {
      sender: "assistant",
      text: "You can schedule a meeting with Zain using the button below 👇",
      action: { label: "📅 Set a Meeting with Zain", link: meetingLink },
    };

    if (matchesKeyword(msg, keywords.about)) return { sender: "assistant", text: about };

    return {
      sender: "assistant",
      text: "I’m Zain’s AI Assistant 🤖. You can ask me about projects, skills, experience, education, contact info, or schedule a meeting.",
    };
  };

  // --- Send message ---
  const sendMessage = (): void => {
    if (!input.trim()) return;
    const userMsg: Message = { sender: "user", text: input };
    const reply = getReply(input);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Floating AI Assistant Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-2xl transition-transform duration-300 z-50 animate-bounce-slow"
      >
        <Bot className="w-7 h-7" />
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-5 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl flex flex-col overflow-hidden z-50">
          <div className="bg-blue-600 text-white text-center py-2 font-semibold">Zain’s AI Assistant</div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm max-h-96">
            {messages.map((msg, i) => (
              <div key={i}>
                <div
                  className={`p-2 rounded-xl whitespace-pre-line ${msg.sender === "user"
                    ? "bg-blue-600 text-white self-end text-right"
                    : "bg-gray-100 text-gray-800 self-start"
                    }`}
                >
                  {msg.text}
                </div>
                {msg.action && (
                  <div className="mt-2 text-center">
                    <a
                      href={msg.action.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition text-sm"
                    >
                      {msg.action.label}
                    </a>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex items-center border-t border-gray-200 p-2">
            <input
              autoFocus
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="flex-1 border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-300 placeholder-gray-500 text-gray-900"
            />
            <button
              onClick={sendMessage}
              className="ml-2 bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

