/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Terminal, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Integrations() {
  const integrations = [
    { name: "OpenAI", desc: "Model Orchestration", badge: "GPT pipelines" },
    { name: "Slack", desc: "Notification Streams", badge: "webhook sync" },
    { name: "Notion", desc: "Database Scraper", badge: "markdown dump" },
    { name: "Discord", desc: "Slash Commands", badge: "event stream" },
    { name: "Google Drive", desc: "Asset Archiving", badge: "backup sync" },
    { name: "Stripe", desc: "Transaction Ledger", badge: "financial hook" },
    { name: "Zapier", desc: "App-to-App Bridge", badge: "5000+ triggers" },
    { name: "HubSpot", desc: "Customer Lead Sync", badge: "automatic log" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section id="integrations" className="py-20 bg-slate-950/70 relative overflow-hidden grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400 bg-violet-950/40 px-3 py-1 rounded-full border border-violet-500/20">
            Voidex Link
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white mt-3.5 mb-2">
            Showcasing the tools and platforms we integrate with
          </h2>
          <p className="text-slate-400 text-xs leading-relaxed">
            One-click OAuth handshakes and automated background tasks sync data directly between Voidex nodes and your favorite systems.
          </p>
        </motion.div>

        {/* Integration Grid */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {integrations.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group bg-slate-900/40 hover:bg-slate-900 border border-white/5 hover:border-violet-500/20 rounded-xl p-4 flex flex-col items-center justify-between text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/5 select-none"
            >
              {/* Fake logo placeholder with premium initials style */}
              <div className="h-10 w-10 rounded-lg bg-linear-to-tr from-slate-900 to-slate-800 border border-white/5 group-hover:border-violet-600/35 flex items-center justify-center text-slate-300 font-display font-extrabold text-xs transition-colors group-hover:bg-violet-950/45 group-hover:text-violet-300">
                {item.name.substring(0, 2).toUpperCase()}
              </div>

              <div className="mt-3">
                <span className="font-semibold text-xs text-white block truncate">{item.name}</span>
                <span className="text-[9px] font-mono text-slate-500 block leading-none mt-1 truncate">{item.desc}</span>
              </div>

              <span className="text-[8px] font-mono font-semibold text-slate-400 border border-white/5 bg-slate-950 rounded mt-3 px-1.5 py-0.5 group-hover:text-violet-400 group-hover:border-violet-500/10">
                {item.badge}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom micro-connection text line */}
        <motion.p 
          className="text-center text-[10px] font-mono text-slate-500 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          🔒 TLS 1.3 Encryption active • AES-256 Key Shards verified dynamically
        </motion.p>

      </div>
    </section>
  );
}
