/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, ArrowRight, Github, Twitter, Linkedin, Send, Terminal, Cpu } from 'lucide-react';

interface FooterProps {
  onTrialClick: () => void;
  onDemoClick: () => void;
  onHelpClick: () => void;
  onPricingClick: () => void;
}

export default function Footer({ onTrialClick, onDemoClick, onHelpClick, onPricingClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 relative overflow-hidden">
      
      {/* 1. SECTION 08 - FINAL CALL TO ACTION (CTA BANNER ELEMENT) */}
      <div className="relative border-b border-white/5 bg-radial from-violet-950/20 via-slate-950/10 to-slate-950/0 py-20 px-6 sm:px-12 text-center lg:py-24">
        {/* Glow orbs */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 h-[300px] w-[300px] rounded-full glowing-orb opacity-10 filter blur-3xl" />
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 -z-10 h-[250px] w-[250px] rounded-full glowing-orb-cyan opacity-10 filter blur-3xl opacity-20" />

        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-4">
            Ready to build the future with AI?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Join thousands of developers and innovative businesses already using Voidex to automate, optimize and scale their software workloads.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onTrialClick}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 text-sm font-semibold text-white shadow-xl shadow-violet-500/10 hover:shadow-violet-500/20 active:scale-98 transition-all cursor-pointer"
            >
              Start Free Trial
            </button>
            <button
              onClick={onDemoClick}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-semibold text-white transition-all cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>

      {/* 2. SECTION 09 - FOOTER NAVIGATION COLUMNS */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Company Brief Branding (4 Cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-tr from-violet-600 to-indigo-600 text-white shadow-md">
                <Terminal size={15} />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                VOID<span className="text-violet-400">EX</span>
              </span>
            </div>
            
            <p className="text-[11.5px] text-slate-400 leading-relaxed max-w-xs">
              Autonomous microarchitectures, real-time telemetry processing guides, self-healing event trackers, and first-class tool synchronizations.
            </p>

            {/* Social handles links */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Twitter handle">
                <Twitter size={15} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub handle">
                <Github size={15} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn handle">
                <Linkedin size={15} />
              </a>
            </div>
          </div>

          {/* Links columns (4 Cols total) */}
          <div className="md:col-span-5 grid grid-cols-3 gap-6">
            
            {/* Column 1 */}
            <div>
              <h4 className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-4">Product</h4>
              <ul className="space-y-2.5 text-[11px] text-slate-400 font-medium">
                <li><a href="#hero" className="hover:text-white transition-colors">Features</a></li>
                <li><button onClick={onTrialClick} className="hover:text-white transition-colors cursor-pointer text-left">AI Agents</button></li>
                <li><a href="#integrations" className="hover:text-white transition-colors">Integrations</a></li>
                <li><button onClick={onPricingClick} className="hover:text-white transition-colors cursor-pointer text-left">Pricing</button></li>
                <li><a href="#changelog" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-4">Resources</h4>
              <ul className="space-y-2.5 text-[11px] text-slate-400 font-medium">
                <li><button onClick={onHelpClick} className="hover:text-white transition-colors cursor-pointer text-left">Docs</button></li>
                <li><button onClick={onHelpClick} className="hover:text-white transition-colors cursor-pointer text-left">Guides</button></li>
                <li><button onClick={onHelpClick} className="hover:text-white transition-colors cursor-pointer text-left">API Specs</button></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><button onClick={onHelpClick} className="hover:text-white transition-colors cursor-pointer text-left">Help Center</button></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-4">Company</h4>
              <ul className="space-y-2.5 text-[11px] text-slate-400 font-medium">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#partners" className="hover:text-white transition-colors">Partners</a></li>
                <li><button onClick={onHelpClick} className="hover:text-white transition-colors cursor-pointer text-left">Contact</button></li>
                <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

          </div>

          {/* Newsletter (3 Cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase">Newsletter</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Get the latest software metrics, platform features, and system updates directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-slate-900 border border-white/5 rounded-lg p-2 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                className="bg-violet-600 hover:bg-violet-500 text-white rounded-lg p-2.5 px-3.5 transition-colors font-bold flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <Send size={11} />
              </button>
            </form>

            {subscribed && (
              <p className="text-[10px] font-mono text-emerald-400 animate-pulse">
                ✔ Welcome aboard! Subscriptions node validated.
              </p>
            )}
          </div>

        </div>

        {/* 3. COPYRIGHT LINE FOOTER */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-4">
          <span>© 2026 VOIDEX. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="text-slate-800">|</span>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>

    </footer>
  );
}
