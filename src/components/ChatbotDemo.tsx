/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { Send, CheckCircle2, User, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";

export default function ChatbotDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "assistant",
      text: "Hey! 👋 How can I help you today with Voidex AI metrics, deployment strategies, or system configurations?",
      timestamp: new Date()
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [errorText, setErrorText] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to lowest point on message list updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  const presetQueries = [
    "Show me the performance report for this month.",
    "Which integrations are active?",
    "Suggest the best pricing plan for a growing team."
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isPending) return;

    setErrorText("");
    
    // Construct user message turn
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setIsPending(true);

    try {
      // Map previous turns for contextual conversation memory history
      // Keep only last 8 turns.
      const chatHistory = messages
        .filter(m => m.id !== "init-1")
        .slice(-8)
        .map(m => ({
          sender: m.sender,
          text: m.text
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory
        })
      });

      if (!res.ok) {
        throw new Error("Target node gateway exception");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        text: data.text,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText("Interrupted connection to Voidex host. Standby link was fallback resolved.");
      
      // Fallback response inside state anyway
      const fallbackReply: ChatMessage = {
        id: `assist-fallback-${Date.now()}`,
        sender: "assistant",
        text: `⚠️ **Standalone Offline Mode**: Connection to the real-time node is busy, but local metrics are active.\n\nHere is some status context: Total platform revenue stands at $24,880 (+12.5% increase), active status consists of 32 nodes, and overall client retention index represents 98.6%.\n\nLet me know how else I can assist you offline!`,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section id="demo" className="py-24 bg-slate-900 border-t border-b border-white/5 relative overflow-hidden">
      
      {/* Visual background lights representing data tunnels */}
      <div className="absolute top-1/4 right-0 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full glowing-orb opacity-10 filter blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          
          {/* Information & Highlight (Left Size 5) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400">
              Interactive sandbox demo
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Meet your new <span className="bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">AI Assistant</span>.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Trained directly on internal database metrics, support manuals, API docs, and platform schemas. Ask anything about performance, tools, and pricing.
            </p>

            {/* Bullets with icons */}
            <div className="space-y-4 pt-4">
              {[
                { title: "Instant production insights", desc: "Access sales reports, agent node allocations, and metric statistics immediately in plain natural language." },
                { title: "Smart, contextual recall", desc: "Maintains conversational memory over active message flows so you can iterate on analytics or configurations." },
                { title: "Self-healing status check", desc: "Monitors internal pipelines and returns actionable diagnostics with integrated step suggestions." }
              ].map((bullet, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="h-6 w-6 shrink-0 rounded-full bg-violet-950/80 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-white">{bullet.title}</h4>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{bullet.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Static Mock Sources connected panels */}
            <div className="p-4 rounded-xl border border-white/5 bg-slate-950/40 mt-6 md:max-w-md">
              <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase block mb-3.5">
                ACTIVE COGNITIVE DATA SOURCES:
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {["Analytics Dashboard", "Revenue Ledger", "Marketing Channels", "Customer Feedback"].map((src, idx) => (
                  <div key={idx} className="flex items-center gap-2 rounded-lg bg-slate-950/60 p-2.5 border border-white/5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="text-[10px] font-mono text-slate-300 truncate">{src}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fully Interactive Chat Window Mock (Right Size 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950 shadow-2xl overflow-hidden min-h-[480px]">
            
            {/* Chatbot Window Header */}
            <div className="bg-slate-950/90 border-b border-white/5 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-tr from-violet-600 to-indigo-600">
                  <Sparkles size={14} className="text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-white">Voidex AI Bot</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 block">gateway-node: central-gemini-3.5</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-violet-400 bg-violet-950/50 p-1 px-2 rounded border border-violet-500/15">
                  SECURE ENDPOINT
                </span>
              </div>
            </div>

            {/* Chat Logs Window */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 max-h-[340px] bg-slate-950/60">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    m.sender === "user" ? "ml-auto flex-row-reverse" : ""
                  }`}
                >
                  {/* Avatar wrapper */}
                  <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${
                    m.sender === "user" ? "bg-indigo-950 text-indigo-400" : "bg-violet-950 text-violet-400"
                  }`}>
                    {m.sender === "user" ? <User size={12} /> : <Sparkles size={12} />}
                  </div>

                  {/* Bubble body */}
                  <div className={`p-3 rounded-2xl whitespace-pre-wrap text-[11.5px] font-sans leading-relaxed ${
                    m.sender === "user"
                      ? "bg-linear-to-tr from-indigo-600 to-violet-600 text-white rounded-tr-none"
                      : "bg-slate-900 border border-white/5 text-slate-200 rounded-tl-none font-normal"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {isPending && (
                <div className="flex items-start gap-2.5 max-w-[85%]">
                  <div className="h-7 w-7 rounded-lg bg-violet-950 text-violet-400 flex items-center justify-center shrink-0">
                    <RefreshCw size={12} className="animate-spin" />
                  </div>
                  <div className="p-3.5 bg-slate-900/40 rounded-2xl rounded-tl-none border border-white/5 text-slate-400 text-xs flex items-center gap-2 font-mono">
                    <span className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span>Voidex resolving matrix...</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Error Indicator (if any) */}
            {errorText && (
              <div className="bg-amber-950/20 border-t border-b border-amber-500/20 px-4 py-2 text-[10px] text-amber-300 font-mono flex items-center gap-2">
                <AlertCircle size={12} />
                <span>{errorText}</span>
              </div>
            )}

            {/* Preset Query Tags Overlay */}
            <div className="p-3 bg-slate-950/90 border-t border-white/5 space-y-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-bold tracking-wider block">
                SUGGESTED DISCOVERY QUERIES:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {presetQueries.map((query, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(query)}
                    className="text-[10px] text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-850/80 px-2.5 py-1.5 rounded-lg border border-white/5 hover:border-violet-500/25 transition-all text-left cursor-pointer"
                  >
                    "{query}"
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom text Input Area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(userInput);
              }}
              className="p-3.5 bg-slate-950 border-t border-white/5 flex gap-2"
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask Voidex AI anything about solutions or specs..."
                className="flex-1 bg-slate-900 rounded-lg p-2.5 px-4 text-xs text-white placeholder-slate-500 border border-white/5 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500/40"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isPending}
                className="rounded-lg bg-violet-600 hover:bg-violet-500 text-white p-2.5 px-4 transition-colors font-bold flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send size={12} />
              </button>
            </form>

          </div>

        </div>
      </div>
    </section>
  );
}
