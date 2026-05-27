/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Quote, Award, Users, CheckSquare } from 'lucide-react';
import { Testimonial } from '../types';
import { motion } from 'motion/react';

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      name: "Sarah Johnson",
      role: "Head of Engineering",
      company: "Acme Cloud Corp",
      quote: "Voidex completely reformed how we distribute model actions and query backend telemetry. The autonomous agent workflows run smoothly with zero supervisor latency.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Mike Anderson",
      role: "Solutions Lead",
      company: "TechFlow Systems",
      quote: "The autonomous agent nodes are genuinely intelligent. I was able to connect Slack logs, Notion blocks, and Stripe ledgers in seconds. Our operational overhead is down 40%.",
      rating: 5,
      avatar: "MA"
    },
    {
      name: "Emily Davis",
      role: "VP of Product",
      company: "Nexora Global",
      quote: "Customer feedback parsing in natural language has saved us hundreds of staff hours. Voidex is incredibly robust, highly accurate, and extremely easy to scale.",
      rating: 5,
      avatar: "ED"
    }
  ];

  const stats = [
    { label: "Active Integrations", value: "10K+", desc: "operational node webhooks", icon: Users },
    { label: "Customer Retention", value: "98.6%", desc: "SLA compliance success", icon: Award },
    { label: "Average Rating", value: "4.9/5", desc: "developer happiness score", icon: CheckSquare }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.98, y: 15 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-950 status-grid overflow-hidden grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400 bg-violet-950/40 px-3 py-1 rounded-full border border-violet-500/20">
            Developer Feedback
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-3.5 mb-4">
            Loved by fast-moving teams around the world
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Read how global engineers, enterprise organizations, and scaleups utilize Voidex AI agent layers to automate business logic pipelines.
          </p>
        </motion.div>

        {/* Testimonials Quote Cards (Col 8) & Bento Stats Cards (Col 4) Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Testimonies (Left Column, Size 8) */}
          <motion.div 
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {reviews.map((r, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-slate-900/40 border border-white/5 p-5 rounded-2xl flex flex-col justify-between hover:border-violet-500/15 hover:bg-slate-900/60 transition-all duration-300 relative group overflow-hidden h-full"
              >
                {/* Micro glowing decoration */}
                <div className="absolute top-0 right-0 h-16 w-16 -mr-4 -mt-4 bg-violet-600/5 rounded-full filter blur-xl group-hover:scale-150 transition-transform duration-500" />
                
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} size={11} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote text body */}
                  <p className="text-slate-300 text-xs italic leading-relaxed min-h-[110px]">
                    "{r.quote}"
                  </p>
                </div>

                {/* Account info footer */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-4 mt-6">
                  <div className="h-8 w-8 rounded-lg bg-linear-to-tr from-violet-600 to-indigo-600 font-display font-black text-xs text-white flex items-center justify-center shadow-md">
                    {r.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-white leading-none">{r.name}</h4>
                    <span className="text-[10px] text-slate-500 block mt-1">{r.role}, {r.company}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bento Stats Panel (Right Column, Size 4) */}
          <motion.div 
            className="lg:col-span-4 grid grid-cols-1 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-slate-900/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between hover:border-violet-500/15 hover:bg-slate-900/60 transition-all duration-300"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase block leading-none">{st.label}</span>
                    <div className="text-2.5xl font-mono font-black text-white">{st.value}</div>
                    <span className="text-[10px] text-slate-400 block leading-none">{st.desc}</span>
                  </div>
                  <div className="p-3 bg-slate-950 border border-white/5 rounded-xl text-violet-400 shrink-0 shadow-md">
                    <Icon size={16} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
