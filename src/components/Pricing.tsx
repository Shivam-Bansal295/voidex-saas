/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PricingProps {
  onPlanClick: (planName: string) => void;
}

export default function Pricing({ onPlanClick }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: "Starter",
      description: "For individuals getting started",
      price: billingPeriod === 'monthly' ? 19 : 15,
      features: [
        "Up to 5 active agent nodes",
        "10,000 system tasks / month",
        "Basic visual workflow pipelines",
        "Standard latency analytics",
        "Email & Discord community support"
      ],
      ctaText: "Get Started",
      isPopular: false
    },
    {
      name: "Pro",
      description: "For growing teams & businesses",
      price: billingPeriod === 'monthly' ? 49 : 39,
      features: [
        "Up to 25 active agent nodes",
        "50,000 system tasks / month",
        "Priority queue processing shunts",
        "Continuous webhook synchronizations",
        "Advanced performance dashboards",
        "Dedicated Slack priority support"
      ],
      ctaText: "Start Free Trial",
      isPopular: true
    },
    {
      name: "Business",
      description: "For teams scaling heavy workloads",
      price: billingPeriod === 'monthly' ? 129 : 99,
      features: [
        "Up to 100 active agent nodes",
        "200,000 system tasks / month",
        "Custom dataset cognitive training",
        "Multimodal media synthesis lanes",
        "Advanced real-time statistics logs",
        "SLA guaranteed uptime shunts"
      ],
      ctaText: "Start Free Trial",
      isPopular: false
    },
    {
      name: "Enterprise",
      description: "For large enterprise organizations",
      price: "Custom",
      features: [
        "Unlimited custom agent instances",
        "Unlimited workflow executions",
        "Dedicated isolated Docker runtime",
        "Self-contained sandbox deploy support",
        "SLA guaranteed 99.99% operational uptime",
        "Dedicated solutions engineer support"
      ],
      ctaText: "Contact Sales",
      isPopular: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="pricing" className="py-24 bg-slate-900 border-t border-b border-white/5 relative overflow-hidden">
      
      {/* Background glowing shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full glowing-orb opacity-10 filter blur-3xl animate-pulse duration-[12000ms]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-violet-400 bg-violet-950/40 px-3 py-1 rounded-full border border-violet-500/20">
            Subscription Options
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mt-4 mb-4">
            Simple, clear and conversion-focused pricing plans
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            All plans start with a 14-day risk-free trial. Choose the volume tier that aligns with your operations and scale node threads dynamically.
          </p>

          {/* Billing Period Toggle Switch with smooth Layout states */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-xs font-medium transition-colors duration-300 ${billingPeriod === 'monthly' ? 'text-white' : 'text-slate-500'}`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-slate-850 p-0.5 border border-white/10 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Billing Period"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`inline-block h-4.5 w-4.5 rounded-full bg-violet-500 shadow-md ${
                  billingPeriod === 'yearly' ? 'translate-x-[20px]' : 'translate-x-[1px]'
                }`}
              />
            </button>
            <span className={`text-xs font-medium transition-colors duration-300 flex items-center gap-1.5 ${billingPeriod === 'yearly' ? 'text-violet-300' : 'text-slate-500'}`}>
              Billed Annually <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-500/10 rounded px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider">Save 20%</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards Grid (Staggered Entrance on View) */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {plans.map((plan) => {
            const isCustom = typeof plan.price === 'string';
            return (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                className={`relative rounded-2xl border flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-2xl ${
                  plan.isPopular
                    ? "bg-linear-to-b from-slate-950 to-slate-950 border-violet-500 shadow-xl shadow-violet-500/10 hover:shadow-violet-500/20 hover:-translate-y-1 scale-102"
                    : "bg-slate-950/40 border-white/5 hover:border-white/10 hover:bg-slate-950/80 hover:-translate-y-1"
                }`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-violet-600 to-indigo-600 px-3.5 py-1 text-[10px] sm:text-xxs font-mono font-bold uppercase tracking-wider text-white shadow-md shadow-violet-500/20 flex items-center gap-1 select-none">
                    <Sparkles size={10} className="text-white fill-white animate-pulse" />
                    <span>Most Popular</span>
                  </div>
                )}

                {/* Plan Header */}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">{plan.name}</h3>
                  </div>
                  <p className="text-slate-400 text-xxs mt-1 min-h-[30px] leading-relaxed">{plan.description}</p>

                  {/* Price display with fine-grained AnimatePresence text switch */}
                  <div className="mt-4 flex items-baseline gap-1 relative border-b border-white/5 pb-5 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={billingPeriod + String(plan.price)}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-baseline gap-1"
                      >
                        {!isCustom ? (
                          <>
                            <span className="text-2xl font-extrabold font-mono text-white">$</span>
                            <span className="text-4xl font-extrabold font-mono tracking-tight text-white">{plan.price}</span>
                            <span className="text-xxs font-mono text-slate-500 ml-1">/ {billingPeriod === 'monthly' ? 'month' : 'mo billed yearly'}</span>
                          </>
                        ) : (
                          <span className="text-3xl font-extrabold font-display tracking-tight text-white mb-2">{plan.price}</span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Features Bullet details */}
                  <div className="mt-6 space-y-3">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-slate-300 text-xs">
                        <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full mt-0.5 ${
                          plan.isPopular ? "bg-violet-950 text-violet-400" : "bg-white/5 text-slate-400"
                        }`}>
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan CTA button footer */}
                <button
                  onClick={() => onPlanClick(plan.name)}
                  className={`w-full font-semibold text-xs rounded-xl py-3 mt-8 transition-all active:scale-98 cursor-pointer ${
                    plan.isPopular
                      ? "bg-linear-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/15 hover:shadow-violet-500/30"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/10"
                  }`}
                >
                  {plan.ctaText}
                </button>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
