/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { Cpu, Zap, BarChart3, Radio, Shield, Layers } from 'lucide-react';
import { motion, useInView } from 'motion/react';

// Animated count-up number
function CountUp({ target, suffix = "", delay = 0 }: { target: number; suffix?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });

  return (
    <span ref={ref}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.01, delay }}
      >
        {inView ? (
          <motion.span
            initial={0}
            animate={{ value: target } as any}
            transition={{ duration: 1.5, delay, ease: "easeOut" }}
          >
            {target}{suffix}
          </motion.span>
        ) : "0"}
      </motion.span>
    </span>
  );
}

// Animated sparkline mini chart for card accents
function MiniSparkline({ values, color }: { values: number[]; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const max = Math.max(...values);
  const h = 24;
  const w = 80;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / max) * h}`).join(" ");

  return (
    <svg ref={ref} width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="opacity-60">
      <motion.polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
    </svg>
  );
}

export default function Features() {
  const cards = [
    {
      title: "AI-Powered Agents",
      desc: "Deploy smart, customized AI agents that can read context, understand requirements, crawl technical databases, and deliver structured outputs instantly.",
      icon: Cpu,
      badge: "Self-Driving Engine",
      color: "from-violet-500/20 to-purple-500/5",
      accentColor: "#8b5cf6",
      sparkValues: [20, 45, 30, 60, 40, 80, 55, 90, 70, 100],
      statLabel: "Agents deployed",
      statValue: 12400,
      statSuffix: "+"
    },
    {
      title: "Workflow Automation",
      desc: "Connect event listeners and trigger deep actions automatically. Form custom conditional chains to automate repetitive workspace processes.",
      icon: Zap,
      badge: "Zero-Latency Hooks",
      color: "from-amber-500/20 to-orange-500/5",
      accentColor: "#f59e0b",
      sparkValues: [10, 30, 20, 50, 40, 70, 60, 80, 65, 90],
      statLabel: "Automations run",
      statValue: 3200000,
      statSuffix: "+"
    },
    {
      title: "Real-time Analytics",
      desc: "Monitor inbound telemetry, API request speed, agent activity cycles, and financial growth reports as they stream into the platform database live.",
      icon: BarChart3,
      badge: "Instant Reporting",
      color: "from-blue-500/20 to-cyan-500/5",
      accentColor: "#06b6d4",
      sparkValues: [40, 55, 35, 75, 50, 85, 60, 95, 70, 100],
      statLabel: "Events tracked / sec",
      statValue: 48000,
      statSuffix: ""
    },
    {
      title: "Smart Integrations",
      desc: "Inject webhook payloads and sync assets seamlessly with Slack, Discord, Notion, Stripe, Google Drive, and Zapier with simple OAuth verification.",
      icon: Radio,
      badge: "Platform Link",
      color: "from-pink-500/20 to-violet-500/5",
      accentColor: "#ec4899",
      sparkValues: [25, 40, 30, 55, 45, 65, 50, 75, 60, 85],
      statLabel: "Connected platforms",
      statValue: 120,
      statSuffix: "+"
    },
    {
      title: "Enterprise Security",
      desc: "Guard user data with multi-layer symmetric token encryption, strict role-based access permissions, and continuous event logs auditing.",
      icon: Shield,
      badge: "SLA Guaranteed",
      color: "from-emerald-500/20 to-teal-500/5",
      accentColor: "#10b981",
      sparkValues: [90, 92, 88, 95, 91, 97, 94, 98, 96, 99],
      statLabel: "Uptime SLA",
      statValue: 99,
      statSuffix: ".99%"
    },
    {
      title: "Scalable Infrastructure",
      desc: "Deploy nodes on high-performance virtualization frameworks built to auto-scale on demand with zero manual intervention or downtime.",
      icon: Layers,
      badge: "Infinite Nodes",
      color: "from-indigo-500/20 to-blue-500/5",
      accentColor: "#6366f1",
      sparkValues: [15, 35, 25, 60, 45, 80, 60, 95, 75, 100],
      statLabel: "Active cluster nodes",
      statValue: 8500,
      statSuffix: "+"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="features" className="py-24 bg-slate-950/90 relative overflow-hidden grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400 bg-violet-950/40 px-3 py-1 rounded-full border border-violet-500/20">
            Platform Capabilities
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-4 mb-4">
            Highlighting the key solutions we build for you
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Voidex merges generative AI execution, visual no-code workflows, and high-performance server-side event tracking into a cohesive environment.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-100px" }}
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative rounded-2xl border border-white/5 bg-slate-950/40 p-6 shadow-md transition-all duration-300 hover:bg-slate-950/80 hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/5 overflow-hidden"
                whileHover={{ scale: 1.01 }}
              >
                {/* Glow backdrop */}
                <div className="absolute top-0 left-0 h-40 w-42 rounded-full bg-radial from-violet-500/5 to-transparent filter blur-2xl group-hover:scale-125 transition-all duration-500" />

                {/* Icon + Badge row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-white/5 text-violet-400 group-hover:text-white group-hover:bg-violet-600 transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider uppercase border border-white/5 rounded px-2 py-0.5">
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-display text-sm font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-5">
                  {card.desc}
                </p>

                {/* Divider */}
                <div className="border-t border-white/5 pt-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">{card.statLabel}</span>
                    <span className="text-base font-bold font-mono text-white">
                      {card.statValue.toLocaleString()}{card.statSuffix}
                    </span>
                  </div>
                  <MiniSparkline values={card.sparkValues} color={card.accentColor} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Scroll-triggered animated stat strip */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/5 pt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          {[
            { label: "Enterprise clients", value: "3,200+", barWidth: "75%", color: "#8b5cf6" },
            { label: "Avg latency", value: "42ms", barWidth: "88%", color: "#06b6d4" },
            { label: "Uptime SLA", value: "99.99%", barWidth: "96%", color: "#10b981" },
            { label: "API calls / day", value: "1.2B+", barWidth: "60%", color: "#f59e0b" },
          ].map((item, i) => {
            const barRef = useRef(null);
            const barInView = useInView(barRef, { once: false, margin: "-40px" });
            return (
              <div key={i} ref={barRef} className="space-y-2">
                <div className="text-2xl font-bold font-display text-white">{item.value}</div>
                <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wide">{item.label}</div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={barInView ? { width: item.barWidth } : { width: 0 }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
