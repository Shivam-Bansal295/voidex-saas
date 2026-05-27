/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Terminal, ArrowRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onPricingClick: () => void;
  onFeaturesClick: () => void;
  onChatClick: () => void;
}

export default function Navbar({ onPricingClick, onFeaturesClick, onChatClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo & Brand */}
          <div className="flex items-center gap-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-tr from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              <Terminal size={18} className="text-white" />
              <div className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              VOID<span className="text-violet-400">EX</span>
            </span>
          </div>

          {/* Nav Items (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Product
            </a>
            <button
              onClick={onFeaturesClick}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Features
            </button>
            <button
              onClick={onPricingClick}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              onClick={onChatClick}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Docs & Help
            </button>
            <a href="#company" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Company
            </a>
          </div>

          {/* Right Action buttons — including theme toggle */}
          <div className="hidden md:flex items-center gap-4">
            {/* ── Light / Dark toggle ── */}
            <ThemeToggle />

            <button
              onClick={onChatClick}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={onPricingClick}
              className="get-started group relative flex items-center gap-1 overflow-hidden rounded-lg bg-linear-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/10 transition-all hover:shadow-violet-500/20 active:scale-98 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b border-white/5 bg-slate-950 px-4 py-4 space-y-3">
          <a
            href="#hero"
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-900 hover:text-white"
          >
            Product
          </a>
          <button
            onClick={() => { onFeaturesClick(); setIsOpen(false); }}
            className="block w-full text-left rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer"
          >
            Features
          </button>
          <button
            onClick={() => { onPricingClick(); setIsOpen(false); }}
            className="block w-full text-left rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer"
          >
            Pricing
          </button>
          <button
            onClick={() => { onChatClick(); setIsOpen(false); }}
            className="block w-full text-left rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-900 hover:text-white cursor-pointer"
          >
            Docs & Help
          </button>
          <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
            <button
              onClick={() => { onChatClick(); setIsOpen(false); }}
              className="w-full text-center rounded-md px-3 py-2.5 text-base font-medium text-slate-400 hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => { onPricingClick(); setIsOpen(false); }}
              className="w-full block text-center rounded-md bg-linear-to-r from-violet-600 to-indigo-600 px-3 py-2.5 text-base font-medium text-white shadow-md shadow-violet-500/10 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
