/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardShowcase from './components/DashboardShowcase';
import Features from './components/Features';
import ChatbotDemo from './components/ChatbotDemo';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { X, CheckCircle, Terminal, HelpCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { theme } = useTheme();
  const [modalType, setModalType] = useState<'trial' | 'demo' | 'help' | null>(null);
  const [modalStep, setModalStep] = useState(1);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [compileLogs, setCompileLogs] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);


  // Scroll utilities
  const scrollToIdHandler = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerMockCompilation = () => {
    setIsCompiling(true);
    setCompileLogs(["[Voidex] Initiating node template setup...", "[Voidex] Binding virtual port 9042..."]);
    
    setTimeout(() => {
      setCompileLogs(prev => [...prev, "[OK] Virtual API port operational.", "[Voidex] Shunting cognitive models into stack..."]);
    }, 800);

    setTimeout(() => {
      setCompileLogs(prev => [...prev, "[OK] Gemini-3.5-Flash context bound.", "[Voidex] Launching autonomous Node-1 thread..."]);
    }, 1600);

    setTimeout(() => {
      setCompileLogs(prev => [...prev, "[✔ SUCCESS] Node running live.", "[Ready] Sandbox verified. welcome aboard! 🎉"]);
      setIsCompiling(false);
      setModalStep(3);
    }, 2500);
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-violet-500/30 selection:text-violet-200 transition-colors duration-300 ${
      theme === 'dark'
        ? 'bg-slate-950 text-slate-100'
        : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* 1. Header Navigation */}
      <Navbar 
        onPricingClick={() => scrollToIdHandler('pricing')} 
        onFeaturesClick={() => scrollToIdHandler('features')} 
        onChatClick={() => scrollToIdHandler('demo')}
      />

      {/* 2. Hero Header Block */}
      <Hero 
        onTrialClick={() => { setModalType('trial'); setModalStep(1); setCompileLogs([]); }}
        onDemoClick={() => { setModalType('demo'); setModalStep(1); }}
      />

      {/* 3. Dashboard showcases tab system */}
      <DashboardShowcase />

      {/* 4. Modular Features grid outline */}
      <Features />

      {/* 5. Live AI Assistant interaction arena */}
      <ChatbotDemo />

      {/* 6. External Stack integration slide */}
      <Integrations />

      {/* 7. Subscriptions Tiers plans */}
      <Pricing 
        onPlanClick={(tier) => {
          setModalType('trial');
          setModalStep(1);
          setCompileLogs([]);
        }}
      />

      {/* 8. Bento score testimonials */}
      <Testimonials />

      {/* 9. Final CTAs and Footer navigation anchors */}
      <Footer 
        onTrialClick={() => { setModalType('trial'); setModalStep(1); setCompileLogs([]); }}
        onDemoClick={() => { setModalType('demo'); setModalStep(1); }}
        onHelpClick={() => setModalType('help')}
        onPricingClick={() => scrollToIdHandler('pricing')}
      />

      {/* INTERACTIVE MODALS COMPONENT WORKSPACE */}
      <AnimatePresence mode="wait">
        {modalType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop overlay closely coordinated with obsidian */}
            <motion.div 
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm cursor-pointer"
              onClick={() => setModalType(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />

            <motion.div 
              className="relative w-full max-w-md rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-slate-950/90 z-10"
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            >
              {/* Close handle button */}
              <button 
                onClick={() => setModalType(null)}
                className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {/* Trial setup Wizard flow */}
              {modalType === 'trial' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-violet-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Voidex Onboarding Portal</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {modalStep === 1 && (
                      <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4.5"
                      >
                        <h3 className="font-display text-lg font-bold text-white">Bootstrap your Free Trial Nodes</h3>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          Enter your email to verify your standby sandboxed Docker container and activate up to 25 self-driving agents.
                        </p>

                        <div className="space-y-3">
                          <label className="block text-[10px] font-mono text-slate-500 uppercase font-bold">Workspace email</label>
                          <input 
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={registerEmail}
                            onChange={(e) => setRegisterEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-white/5 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                          />
                        </div>

                        <button
                          disabled={!registerEmail.trim()}
                          onClick={() => { setModalStep(2); triggerMockCompilation(); }}
                          className="w-full rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 transition-all text-center disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <span>Deploy Container Namespace</span>
                          <ArrowRight size={12} />
                        </button>
                      </motion.div>
                    )}

                    {modalStep === 2 && (
                      <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 text-left"
                      >
                        <h3 className="font-display text-lg font-bold text-white animate-pulse">Compiling Node Server...</h3>
                        <p className="text-slate-400 text-xs">
                          We are booting your dedicated thread inside our virtualization cluster.
                        </p>

                        {/* Green console logs output */}
                        <div className="p-4 rounded-lg bg-slate-900 border border-white/5 font-mono text-[10px] space-y-1.5 text-slate-300 select-none min-h-[140px]">
                          {compileLogs.map((log, idx) => (
                            <div key={idx} className={log.startsWith('[OK]') ? 'text-emerald-400 font-bold' : log.startsWith('[✔ SUCCESS]') ? 'text-cyan-400 font-bold' : 'text-slate-300'}>
                              {log}
                            </div>
                          ))}
                          {isCompiling && (
                            <div className="text-violet-400 animate-pulse flex items-center gap-1.5 mt-2">
                              <span className="h-1.5 w-1.5 bg-violet-400 rounded-full animate-ping" />
                              <span>Streaming cluster telemetry...</span>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {modalStep === 3 && (
                      <motion.div 
                        key="step3"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, type: "spring" }}
                        className="text-center space-y-4 py-4"
                      >
                        <div className="h-12 w-12 rounded-full bg-emerald-950/60 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                          <CheckCircle size={24} className="stroke-[2.5px]" />
                        </div>
                        
                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg font-bold text-white">Namespace Launched</h3>
                          <p className="text-slate-400 text-xs">
                            Autonomous cloud environment active at <span className="font-mono text-violet-400 bg-slate-900 px-1 py-0.5 rounded">trial-node-9042.voidex.net</span>
                          </p>
                        </div>

                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          We have sent verification keys to <span className="text-slate-400 font-medium">{registerEmail}</span>. Log on to proceed with tool handshakes and start script scheduling.
                        </p>

                        <button
                          onClick={() => setModalType(null)}
                          className="w-full rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-2.5 transition-colors cursor-pointer border border-white/5"
                        >
                          Enter Control panel
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Book a Demo flow */}
              {modalType === 'demo' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider">Live tech briefing</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {modalStep === 1 && (
                      <motion.div 
                        key="demoStep1"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        className="space-y-4"
                      >
                        <h3 className="font-display text-lg font-bold text-white">Book an Architecture Demo</h3>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          Consult with a principal solutions engineer to audit container bottlenecks and map custom autonomous automation structures.
                        </p>

                        <div className="grid grid-cols-2 gap-3.5">
                          <div className="space-y-1.5 text-left">
                            <label className="block text-[10px] font-mono text-slate-500 uppercase font-bold">Select Date</label>
                            <input 
                              type="date"
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              className="w-full bg-slate-900 border border-white/5 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
                            />
                          </div>
                          <div className="space-y-1.5 text-left">
                            <label className="block text-[10px] font-mono text-slate-500 uppercase font-bold">Select Time</label>
                            <input 
                              type="time"
                              value={bookingTime}
                              onChange={(e) => setBookingTime(e.target.value)}
                              className="w-full bg-slate-900 border border-white/5 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
                            />
                          </div>
                        </div>

                        <button
                          disabled={!bookingDate || !bookingTime}
                          onClick={() => setModalStep(2)}
                          className="w-full rounded-xl bg-linear-to-r from-cyan-600 to-teal-600 py-3 text-xs font-semibold text-white shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all text-center disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                        >
                          Schedule Briefing Slot
                        </button>
                      </motion.div>
                    )}

                    {modalStep === 2 && (
                      <motion.div 
                        key="demoStep2"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-4 py-4"
                      >
                        <div className="h-12 w-12 rounded-full bg-cyan-950/60 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/20">
                          <CheckCircle size={24} className="stroke-[2.5px]" />
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="font-display text-lg font-bold text-white">Briefing Confirmed</h3>
                          <p className="text-slate-400 text-xs">
                            Slot validated for <span className="font-mono text-cyan-400 font-bold bg-slate-900 px-1 py-0.5 rounded">{bookingDate}</span> at <span className="font-mono text-cyan-400 font-bold bg-slate-900 px-1 py-0.5 rounded">{bookingTime} UTC</span>
                          </p>
                        </div>

                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          We have compiled your briefing package. An invitation connecting to a secure Google Meet space has been shunted to your registered account coordinates.
                        </p>

                        <button
                          onClick={() => setModalType(null)}
                          className="w-full rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-2.5 transition-colors cursor-pointer border border-white/5"
                        >
                          Got it
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Help & Documentation Portal modal */}
              {modalType === 'help' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider">Interactive knowledge directory</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-white">Standby Support Center</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Access our high-performance reference material or type your query in the direct help widget on our main homepage to let Voidex AI reply in real-time.
                    </p>

                    <div className="space-y-2.5">
                      {[
                        { q: "How are agents bound to datasets?", r: "Voidex Link parses your schemas, uploads semantic vectors, and loads contextual prompts dynamically during node setup." },
                        { q: "What security measures are active?", r: "Every agent executes in an isolated Docker container context, guarded by symmetric key structures and TLS 1.3 protocol loops." },
                        { q: "Can I deploy on-premise templates?", r: "On-prem container namespaces are natively supported under custom Enterprise plans." }
                      ].map((faq, idx) => (
                        <div key={idx} className="p-3 bg-slate-900/50 rounded-xl border border-white/5 text-left text-xxs">
                          <h4 className="font-semibold text-white mb-1">Q: {faq.q}</h4>
                          <p className="text-slate-400 leading-relaxed">{faq.r}</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setModalType(null);
                        scrollToIdHandler('demo');
                      }}
                      className="w-full rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs py-3 transition-colors cursor-pointer block text-center"
                    >
                      Discuss with Live Bot Assistant
                    </button>
                  </div>
                </div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
