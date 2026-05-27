/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from "react";
import { Check, LineChart, Cpu, Zap, Link, ArrowRight, Play, Pause } from "lucide-react";
import { motion, AnimatePresence, useInView } from "motion/react";

// Scroll-triggered bar chart — bars grow upward when scrolled into view
function AnimatedBarChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
  const bars = [30, 45, 35, 60, 50, 75, 40, 85, 95, 65, 50, 30, 45, 60, 80, 70, 55, 65, 90, 100, 70, 50];

  return (
    <div ref={ref} className="h-24 w-full flex items-end gap-1.5 pb-2">
      {bars.map((val, idx) => (
        <div key={idx} className="flex-1 flex flex-col justify-end h-full">
          <motion.div
            className={`w-full rounded-sm ${
              val > 80
                ? "bg-linear-to-t from-violet-600 to-cyan-400"
                : "bg-linear-to-t from-indigo-700 to-indigo-500 opacity-60"
            }`}
            style={{ originY: 1 }}
            initial={{ scaleY: 0, height: `${val}%` }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </div>
      ))}
    </div>
  );
}

// Scroll-triggered line chart (for analytics panel)
function AnimatedMiniLine() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
  const points = [
    { x: 0, y: 100 }, { x: 40, y: 85 }, { x: 80, y: 95 },
    { x: 120, y: 60 }, { x: 160, y: 55 }, { x: 200, y: 35 },
    { x: 240, y: 40 }, { x: 280, y: 25 }, { x: 300, y: 20 },
  ];
  const d = `M ${points.map(p => `${p.x} ${p.y}`).join(" L ")}`;
  const area = `${d} L 300 120 L 0 120 Z`;

  return (
    <div ref={ref} className="h-full w-full">
      <svg className="h-full w-full" viewBox="0 0 300 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="lineGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6d28d9"/>
            <stop offset="60%" stopColor="#a78bfa"/>
            <stop offset="100%" stopColor="#67e8f9"/>
          </linearGradient>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <line x1="0" y1="40" x2="300" y2="40" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

        <motion.path
          d={area}
          fill="url(#areaGrad2)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        <motion.path
          d={d}
          fill="none"
          stroke="url(#lineGrad2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Animated dots appearing along the path */}
        {[
          { cx: 80, cy: 95 }, { cx: 160, cy: 55 }, { cx: 240, cy: 40 }, { cx: 300, cy: 20 }
        ].map((pt, i) => (
          <motion.circle
            key={i}
            cx={pt.cx} cy={pt.cy} r="3"
            fill={i === 3 ? "#38bdf8" : "#a78bfa"}
            stroke="#0f172a" strokeWidth="1.5"
            filter="url(#glow2)"
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.3 + 0.3 * i, duration: 0.35, ease: "backOut" }}
          />
        ))}

        {/* Pulse ring on last dot */}
        <motion.circle
          cx="300" cy="20" r="3"
          fill="none" stroke="#38bdf8" strokeWidth="1"
          initial={{ r: 3, opacity: 0.7 }}
          animate={inView ? { r: 9, opacity: 0 } : {}}
          transition={{ duration: 1.1, repeat: Infinity, delay: 1.5, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

export default function DashboardShowcase() {
  const [activeFeature, setActiveFeature] = useState("analytics");

  const [agents, setAgents] = useState([
    { id: 1, name: "Researcher Node-4", type: "Docs Scraper", active: true, load: "42%" },
    { id: 2, name: "Copywriter Node-7", type: "Content Producer", active: true, load: "8%" },
    { id: 3, name: "Analyst Node-12", type: "DB Optimizer", active: false, load: "0%" }
  ]);

  const toggleAgent = (id: number) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, active: !a.active, load: !a.active ? "25%" : "0%" } : a));
  };

  const features = [
    {
      id: "analytics",
      label: "Real-time analytics",
      title: "Real-time analytics engine",
      icon: LineChart,
      desc: "Supercharge your insights with instant data metrics. View latency maps, active streams, and cloud execution pipelines without page refreshes.",
      bullets: [
        "Instant performance counters",
        "Configurable metrics dashboards",
        "Streamlined latency logs",
        "Automated alerts and notifications"
      ]
    },
    {
      id: "agents",
      label: "AI agent management",
      title: "Self-driving agent hierarchy",
      icon: Cpu,
      desc: "Deploy, orchestrate, pause, and configure intelligent agents trained on specific data models. Adjust agent permissions and task limits securely.",
      bullets: [
        "Granular token limit adjustments",
        "Interactive control toggles",
        "Detailed performance histories",
        "Auto-scaling backup standby nodes"
      ]
    },
    {
      id: "automation",
      label: "Workflow automation",
      title: "No-code event triggers",
      icon: Zap,
      desc: "Design and deploy chain actions when specific conditions are met. Seamlessly trigger webhooks, code executions, and summary generations.",
      bullets: [
        "Visual trigger-to-action graph",
        "Custom code snippet execution",
        "Branching logical conditions",
        "Self-healing error retry loops"
      ]
    },
    {
      id: "integrations",
      label: "Smart integrations",
      title: "Global connectivity matrix",
      icon: Link,
      desc: "Connect Voidex AI directly with core tools. Synchronize workspaces, match finance logs, ping slack notifications, and auto-archive backups.",
      bullets: [
        "One-click OAuth handshakes",
        "Encrypted credential pipelines",
        "Bi-directional data sync support",
        "Detailed request/response logs"
      ]
    }
  ];

  const current = features.find(f => f.id === activeFeature) || features[0];
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: false, margin: "-80px" });

  return (
    <section ref={sectionRef} id="showcase" className="relative py-24 bg-slate-900 border-t border-b border-white/5 overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full glowing-orb-purple opacity-10 filter blur-3xl animate-pulse duration-[8000ms]" />

      {/* Subtle scan-line overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.6) 2px, rgba(255,255,255,0.6) 3px)", backgroundSize: "100% 3px" }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-4">
            Everything you need, <span className="bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">in one</span> intelligent workspace
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Monitor workloads, configure autonomous agent routines, trigger pipeline automations, and connect core software seamlessly within Voidex.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

          {/* Feature List (Left) */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            {features.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.id === activeFeature;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveFeature(item.id)}
                  className={`flex items-start text-left p-4.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-slate-950/80 border-violet-500/45 shadow-lg shadow-violet-500/5 translate-x-1"
                      : "bg-slate-950/30 border-white/5 hover:bg-slate-950/50 hover:border-white/10"
                  }`}
                  whileHover={{ x: isActive ? 4 : 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={`p-2 rounded-lg mr-4 transition-colors duration-300 ${
                    isActive ? "bg-violet-600 text-white" : "bg-white/5 text-slate-400"
                  }`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-sm transition-colors duration-300 ${isActive ? "text-violet-300" : "text-slate-300"}`}>
                      {item.label}
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      {isActive ? item.desc : "Explore management modules & features."}
                    </p>

                    {isActive && (
                      <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 mt-4 pt-4 border-t border-white/5"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.bullets.map((b, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-center gap-2 text-[11px] text-slate-300 font-medium"
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.06, duration: 0.3 }}
                          >
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-900/40 text-emerald-400">
                              <Check size={10} strokeWidth={2.5} />
                            </span>
                            <span>{b}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Interactive Sandbox Mock (Right) */}
          <motion.div
            className="lg:col-span-7 w-full bg-slate-950 rounded-2xl border border-white/10 p-4 sm:p-5 shadow-2xl relative overflow-hidden min-h-[420px] flex flex-col justify-between"
            initial={{ opacity: 0, x: 20 }}
            animate={sectionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            {/* Glowing corner accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-violet-500/5 rounded-full filter blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <div className="flex items-center gap-1.5">
                <div className="p-1 px-2.5 rounded bg-slate-900 text-[10px] font-mono font-semibold text-violet-400 border border-violet-500/10">
                  SYSTEM // {current.id.toUpperCase()}
                </div>
                <span className="text-xs font-mono text-slate-500">active_node_process.bin</span>
              </div>
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex-1 flex flex-col justify-between"
                >

                  {/* Analytics Tab */}
                  {activeFeature === "analytics" && (
                    <div className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <motion.div
                          className="p-3.5 bg-slate-900/60 rounded-xl border border-white/5"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4 }}
                        >
                          <span className="text-[10px] font-mono text-slate-500 uppercase">System Latency</span>
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-lg font-bold font-mono text-white">42ms</span>
                            <span className="text-[10px] text-emerald-400 font-mono">Stable (-1.2%)</span>
                          </div>
                        </motion.div>
                        <motion.div
                          className="p-3.5 bg-slate-900/60 rounded-xl border border-white/5"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.08 }}
                        >
                          <span className="text-[10px] font-mono text-slate-500 uppercase">Memory Allocation</span>
                          <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-lg font-bold font-mono text-white">12.4 GB</span>
                            <span className="text-[10px] text-slate-400 font-mono">/ 32.0 GB max</span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Animated Bar Chart */}
                      <div className="p-3.5 bg-slate-900/60 rounded-xl border border-white/5 flex-1 flex flex-col justify-between min-h-[160px]">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
                          <span>Inbound Traffic Density</span>
                          <span className="font-mono text-violet-400">99.85% SLA compliance</span>
                        </div>
                        <AnimatedBarChart />
                        <div className="flex justify-between text-[8px] font-mono text-slate-500 pt-1.5 border-t border-white/5">
                          <span>12:00 UTC</span>
                          <span>Active Live Window</span>
                          <span>12:33 UTC (now)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Agents Tab */}
                  {activeFeature === "agents" && (
                    <div className="space-y-4.5 flex-1">
                      <p className="text-[10px] text-slate-400 font-mono">ACTIVE INSTANCES • MANUAL ORCHESTRATION SHUNT</p>
                      <div className="space-y-2.5">
                        {agents.map((agent, i) => (
                          <motion.div
                            key={agent.id}
                            className="p-3 bg-slate-900/60 rounded-xl border border-white/5 flex items-center justify-between"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08, duration: 0.35 }}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`h-2.5 w-2.5 rounded-full ${agent.active ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
                              <div>
                                <div className="font-semibold text-xs text-white">{agent.name}</div>
                                <div className="text-[10px] text-slate-500 font-mono">{agent.type}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <span className="text-[10px] text-slate-500 block">Workload Load</span>
                                <span className="font-mono text-xs font-bold text-white">{agent.load}</span>
                              </div>
                              <button
                                onClick={() => toggleAgent(agent.id)}
                                className={`rounded-lg p-1.5 transition-all text-[11px] flex items-center gap-1 cursor-pointer font-bold ${
                                  agent.active
                                    ? "bg-slate-950 border border-white/10 hover:bg-slate-900 text-amber-500"
                                    : "bg-violet-600 border border-transparent hover:bg-violet-500 text-white"
                                }`}
                              >
                                {agent.active ? <Pause size={10} className="fill-amber-500" /> : <Play size={10} className="fill-white" />}
                                <span className="px-0.5">{agent.active ? "Pause" : "Resume"}</span>
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="p-3 bg-slate-950 text-slate-500 text-[10px] rounded border border-dashed border-white/5 text-center font-mono hover:text-white hover:border-violet-500/40 transition-colors duration-300">
                        + REGISTER NEW CUSTOM NODE AGENT (TOKEN BOUND)
                      </div>
                    </div>
                  )}

                  {/* Automation Tab */}
                  {activeFeature === "automation" && (
                    <div className="space-y-6 flex-1 flex flex-col justify-center">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">

                        {[
                          { badge: "Trigger Event", badgeColor: "text-cyan-400", title: "Stripe Checkout", sub: '"New Purchase"', arrow: true },
                          { badge: "AI Processor Shunt", badgeColor: "text-violet-400", title: "Gemini-3.5-Flash", sub: "Audit purchase context", arrow: true, highlight: true },
                          { badge: "Core Action", badgeColor: "text-emerald-400", title: "Slack Notification", sub: "Send generated brief", arrow: false },
                        ].map((node, i) => (
                          <motion.div
                            key={i}
                            className={`relative p-3 rounded-xl border text-center w-full sm:w-40 text-xs select-none transition-colors duration-300 ${
                              node.highlight
                                ? "bg-linear-to-tr from-violet-950 to-slate-900 border-violet-500/30 text-violet-300 hover:border-violet-500/50"
                                : "bg-slate-900 border-white/5 hover:border-violet-500/20"
                            }`}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.12, duration: 0.4, ease: "backOut" }}
                          >
                            <div className={`text-[9px] font-mono mb-1 uppercase tracking-wider font-semibold ${node.badgeColor}`}>{node.badge}</div>
                            <div className="font-semibold text-white">{node.title}</div>
                            <div className="text-[10px] text-slate-400 mt-1">{node.sub}</div>
                            {node.arrow && (
                              <motion.div
                                className="absolute right-1/2 bottom-[-16px] sm:right-[-12px] sm:bottom-auto translate-y-1/2 sm:translate-y-0 h-4 w-4 bg-violet-600 text-white rounded-full flex items-center justify-center text-[8px] font-mono"
                                animate={{ x: [0, 2, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                              >→</motion.div>
                            )}
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        className="bg-slate-900/40 border border-white/5 p-3 rounded-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <span className="text-[9px] font-mono text-slate-500 block">SIMULATION OUTPUT:</span>
                        <div className="text-xs font-mono text-slate-300 mt-1">
                          <span className="text-emerald-400">✔</span> {"stripe_event: purchase_successful -> context compiled -> generated 251 words summary -> pushed to #sales-log."}
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {/* Integrations Tab */}
                  {activeFeature === "integrations" && (
                    <div className="space-y-4.5 flex-1">
                      <p className="text-[10px] text-slate-400 font-mono">CONNECTED WORKSPACE ENDPOINTS</p>
                      <div className="grid grid-cols-2 gap-3.5">
                        {[
                          { name: "OAuth: Slack Webhook", url: "hooks.slack.com/services/...", status: "Connected", code: 200 },
                          { name: "OAuth: Notion DB Sync", url: "api.notion.com/v1/blocks/...", status: "Connected", code: 200 },
                          { name: "Stripe API Key", url: "api.stripe.com/v3/charges/...", status: "Encrypted", code: 204 },
                          { name: "GitHub Repository Hook", url: "api.github.com/repos/...", status: "Connected", code: 200 }
                        ].map((hook, idx) => (
                          <motion.div
                            key={idx}
                            className="p-3 bg-slate-900/60 border border-white/5 rounded-xl text-left hover:border-violet-500/20 transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.07, duration: 0.35 }}
                            whileHover={{ y: -2 }}
                          >
                            <div className="flex items-center justify-between pb-1.5 border-b border-white/5 mb-1.5">
                              <span className="font-semibold text-[11px] text-white font-display">{hook.name}</span>
                              <span className="font-mono text-[9px] text-emerald-400">{hook.status}</span>
                            </div>
                            <div className="text-[9px] font-mono text-slate-500 truncate">{hook.url}</div>
                            <div className="text-[9px] font-mono text-slate-400 mt-1.5 flex items-center justify-between">
                              <span>HTTP Code:</span>
                              <span className="text-emerald-300 font-bold">{hook.code}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 border-t border-white/5 pt-3 flex items-center justify-between select-none">
              <div className="flex gap-1">
                <span className="text-[10px] font-mono text-slate-500">Node: us-central1-core</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-violet-400 font-semibold flex items-center gap-1">
                  Active Sandbox Mode <ArrowRight size={10} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
