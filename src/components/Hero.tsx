/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Play, Sparkles, TrendingUp, CheckCircle2, Terminal, ArrowUpRight } from "lucide-react";
import { motion, useInView, useAnimation } from "motion/react";

interface HeroProps {
  onTrialClick: () => void;
  onDemoClick: () => void;
}

// Animated SVG line chart with scroll-triggered draw
function AnimatedLineChart() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <div ref={ref} className="h-28 sm:h-32 w-full flex items-end">
      <svg className="h-full w-full" viewBox="0 0 300 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25"/>
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6d28d9"/>
            <stop offset="50%" stopColor="#a78bfa"/>
            <stop offset="100%" stopColor="#38bdf8"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {/* Grid lines */}
        <line x1="0" y1="30" x2="300" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        <line x1="0" y1="60" x2="300" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        <line x1="0" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

        {/* Fill area — animates when in view */}
        <motion.path
          d="M 0 100 Q 40 85 80 95 T 160 55 T 240 40 T 300 20 L 300 120 L 0 120 Z"
          fill="url(#chartGradient)"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={inView ? { opacity: 1, pathLength: 1 } : { opacity: 0, pathLength: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
        />

        {/* The animated line that draws from left to right */}
        <motion.path
          d="M 0 100 Q 40 85 80 95 T 160 55 T 240 40 T 300 20"
          fill="transparent"
          stroke="url(#lineGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
        />

        {/* Data points that pop in after line draws */}
        {[
          { cx: 80, cy: 95 },
          { cx: 160, cy: 55 },
          { cx: 240, cy: 40 },
        ].map((pt, i) => (
          <motion.circle
            key={i}
            cx={pt.cx}
            cy={pt.cy}
            r="3.5"
            fill="#a78bfa"
            stroke="#0f172a"
            strokeWidth="1.5"
            filter="url(#glow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + 0.4 * (i + 1), ease: "backOut" }}
          />
        ))}

        {/* Live endpoint pulse dot */}
        <motion.circle
          cx="300" cy="20" r="4.5"
          fill="#38bdf8"
          filter="url(#glow)"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: [0, 1.3, 1], opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.9 }}
        />
        {/* Ripple ring around live dot */}
        <motion.circle
          cx="300" cy="20" r="4.5"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.5"
          initial={{ r: 4.5, opacity: 0.8 }}
          animate={inView ? { r: 12, opacity: 0 } : {}}
          transition={{ duration: 1.2, repeat: Infinity, delay: 2.0, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}

// Animated donut chart
function AnimatedDonut() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <div ref={ref} className="relative h-20 w-20 mx-auto my-1 flex items-center justify-center">
      <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
        <motion.circle
          cx="18" cy="18" r="15.915" fill="none" stroke="#8b5cf6" strokeWidth="3"
          strokeDasharray="70 30" strokeDashoffset="0"
          initial={{ strokeDasharray: "0 100" }}
          animate={inView ? { strokeDasharray: "70 30" } : { strokeDasharray: "0 100" }}
          transition={{ duration: 1.3, ease: "easeOut", delay: 0.4 }}
        />
        <motion.circle
          cx="18" cy="18" r="15.915" fill="none" stroke="#06b6d4" strokeWidth="3"
          strokeDasharray="15 85" strokeDashoffset="-70"
          initial={{ strokeDasharray: "0 100" }}
          animate={inView ? { strokeDasharray: "15 85" } : { strokeDasharray: "0 100" }}
          transition={{ duration: 1.3, ease: "easeOut", delay: 0.55 }}
        />
        <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" strokeDasharray="15 85" strokeDashoffset="-85" />
      </svg>
      <div className="text-center font-mono">
        <span className="text-sm font-bold text-white">88%</span>
        <span className="block text-[8px] text-slate-500 uppercase tracking-widest leading-none mt-0.5">Online</span>
      </div>
    </div>
  );
}

export default function Hero({ onTrialClick, onDemoClick }: HeroProps) {
  const [pulseCount, setPulseCount] = useState(1429);
  const [revenue, setRevenue] = useState(24880);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => prev + (Math.random() > 0.6 ? 1 : 0));
      if (Math.random() > 0.95) {
        setRevenue((prev) => prev + Math.floor(Math.random() * 10) + 5);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-slate-950 pt-16 pb-24 lg:pt-24 lg:pb-32 grid-bg">
      <div className="absolute top-1/4 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full glowing-orb-purple opacity-30 animate-pulse duration-[8000ms]" />
      <div className="absolute top-1/2 right-10 -z-10 h-[350px] w-[350px] rounded-full glowing-orb-cyan opacity-20 animate-pulse duration-[10000ms]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">

          {/* Hero Content (Left) */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-950/40 px-3.5 py-1 text-xs/6 font-semibold text-violet-300 backdrop-blur-md shadow-lg shadow-violet-950/20 mb-8"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Sparkles size={12} className="text-violet-400" />
              <span>Voidex 2.0 is now live.</span>
              <span className="flex items-center gap-0.5 text-white/80 font-medium hover:text-white transition-colors cursor-pointer">
                Explore the future <ArrowUpRight size={10} />
              </span>
            </motion.div>

            <motion.h1
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-5.5xl mb-6 leading-tight"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              AI Solutions Built for the{" "}
              <span className="relative bg-linear-to-r from-violet-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent">
                Future
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Automate, optimize and scale your business with intelligent AI agents and modern automation pipelines. Start generating value with autonomous actions.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                onClick={onTrialClick}
                className="group flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-violet-500/20 transition-all hover:shadow-violet-500/35 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Start Free Trial</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={onDemoClick}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-base font-semibold text-white transition-all cursor-pointer"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 border border-white/20">
                  <Play size={10} className="fill-white text-white ml-0.5" />
                </div>
                <span>Watch Demo</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Dashboard Showcase Mock (Right) */}
          <motion.div
            className="lg:col-span-7 w-full"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-2xl border border-white/10 bg-slate-950/60 p-2 sm:p-4 shadow-2xl shadow-slate-950/80 backdrop-blur-md">

              <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-4 px-2">
                <div className="flex items-center gap-1.5 align-middle">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                  <span className="text-[10px] font-mono text-slate-500 ml-3">node@voidex-cloud-shell: ~</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                    ● GATEWAY: ONLINE
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3 sm:gap-4 font-sans text-xs text-slate-300">
                {/* Sidebar */}
                <div className="col-span-3 hidden sm:flex flex-col gap-1 border-r border-white/5 pr-3 select-none">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 mb-2">Systems</div>
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "analytics", label: "Analytics" },
                    { id: "agents", label: "AI Agents" },
                    { id: "knowledge", label: "Knowledge" },
                    { id: "integrations", label: "Integrations" },
                    { id: "settings", label: "Settings" }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center justify-start py-2.5 px-3.5 rounded-lg text-left font-medium transition-all duration-300 cursor-pointer ${
                        activeTab === item.id
                          ? "bg-violet-950/50 text-violet-300 border-l-2 border-violet-500"
                          : "hover:bg-white/5 text-slate-400 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}

                  <div className="mt-8 rounded-xl bg-linear-to-b from-violet-950/40 to-slate-950/40 p-3 border border-violet-500/20 text-center">
                    <div className="font-semibold text-violet-300 text-xs mb-1">Upgrade Plan</div>
                    <div className="text-[10px] text-slate-400 mb-2.5">Unlock custom agent triggers and high-priority API lanes.</div>
                    <button
                      onClick={onTrialClick}
                      className="w-full rounded bg-violet-600 hover:bg-violet-500 transition-colors py-1 text-[10px] font-bold text-white shadow-md shadow-violet-500/20 cursor-pointer"
                    >
                      Go Pro
                    </button>
                  </div>
                </div>

                {/* Main workspace */}
                <div className="col-span-12 sm:col-span-9 space-y-4">

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Total Revenue", value: `$${revenue.toLocaleString()}`, sub: "+12.5%", color: "text-white" },
                      { label: "Active Agents", value: "32", sub: "+8.2%", color: "text-white" },
                      { label: "Tasks Completed", value: pulseCount.toLocaleString(), sub: "+23.1%", color: "text-violet-300" },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        className="rounded-xl border border-white/5 bg-slate-950/40 p-3 relative group overflow-hidden transition-colors duration-300 hover:bg-slate-900/40"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                      >
                        <div className="absolute top-0 right-0 h-10 w-10 -mr-3 -mt-3 bg-violet-500/5 rounded-full filter blur-xl group-hover:scale-150 transition-transform duration-500" />
                        <div className="text-[10px] sm:text-xs font-medium text-slate-400">{stat.label}</div>
                        <div className={`text-sm sm:text-lg font-bold font-mono mt-1 ${stat.color}`}>{stat.value}</div>
                        <div className="text-[9px] sm:text-[10px] font-mono text-emerald-400 flex items-center gap-0.5 mt-0.5">
                          <TrendingUp size={10} />
                          <span>{stat.sub}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                    {/* Animated Line Chart */}
                    <div className="md:col-span-8 rounded-xl border border-white/5 bg-slate-950/40 p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-4">
                        <div className="font-semibold text-xs text-white">Revenue Overview</div>
                        <div className="flex gap-2 text-[10px] font-mono">
                          <span className="flex items-center gap-1 text-violet-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" /> API Flows
                          </span>
                        </div>
                      </div>
                      <AnimatedLineChart />
                      <div className="flex justify-between text-[9px] font-mono text-slate-500 mt-2 px-1">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
                      </div>
                    </div>

                    {/* Animated Donut */}
                    <div className="md:col-span-4 rounded-xl border border-white/5 bg-slate-950/40 p-3 flex flex-col justify-between">
                      <div className="font-semibold text-xs text-white mb-2 pb-1 border-b border-white/5">
                        Agents by Status
                      </div>
                      <AnimatedDonut />
                      <div className="space-y-1.5 mt-2.5">
                        {[
                          { label: "Active", color: "bg-violet-500", val: "28" },
                          { label: "Testing", color: "bg-cyan-400", val: "3" },
                          { label: "Idle", color: "bg-slate-600", val: "1" },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-[10px]">
                            <span className={`flex items-center gap-1.5 text-slate-400`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${item.color}`} /> {item.label}
                            </span>
                            <span className="font-mono font-bold text-white">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Logs terminal */}
                  <div className="rounded-xl border border-white/5 bg-slate-950/85 p-3 font-mono text-[10px] sm:text-xs">
                    <div className="flex items-center justify-between text-slate-500 border-b border-white/5 pb-1.5 mb-2.5">
                      <span className="flex items-center gap-1.5 uppercase tracking-wide">
                        <Terminal size={12} className="text-violet-500" /> System Events console
                      </span>
                      <span>Realtime Streams</span>
                    </div>
                    <div className="space-y-1.5 text-slate-300">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-emerald-400">✔ AI Agent "Researcher"</span>
                        <span className="text-slate-400 text-left">scraped developer docs & injected schema index</span>
                        <span className="text-slate-500 whitespace-nowrap">2 min ago</span>
                      </div>
                      <div className="flex justify-between items-start gap-2 border-t border-white/5 pt-1.5">
                        <span className="text-violet-400">♦ Deploy Node-7</span>
                        <span className="text-slate-400 text-left">workflow "Content-Gen" initiated automatically</span>
                        <span className="text-slate-500 whitespace-nowrap">12 min ago</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trusted By */}
        <motion.div
          className="mt-20 lg:mt-24 pt-8 border-t border-white/5 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="text-[11px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-6">
            Trusted by the world's most innovative companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-40 px-4">
            {[
              { name: "Google", desc: "Enterprise cloud validation" },
              { name: "Microsoft", desc: "Framework automation" },
              { name: "Discord", desc: "Community webhook sync" },
              { name: "Notion", desc: "Dynamic document parser" },
              { name: "Stripe", desc: "Continuous ledger sync" }
            ].map((company) => (
              <div key={company.name} className="group flex flex-col items-center select-none">
                <span className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-white hover:text-violet-400 transition-colors duration-300 cursor-default">
                  {company.name}
                </span>
                <span className="hidden sm:inline text-[8px] font-mono text-slate-500 tracking-wider">
                  {company.desc}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
