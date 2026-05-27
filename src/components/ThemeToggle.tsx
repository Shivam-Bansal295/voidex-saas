/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative flex items-center justify-center w-12 h-6 rounded-full border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
        dark:bg-slate-800 dark:border-white/10 dark:hover:border-violet-500/40
        light:bg-slate-100 light:border-slate-200 light:hover:border-violet-400"
    >
      {/* Track fill */}
      <motion.span
        className="absolute inset-0 rounded-full"
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'linear-gradient(135deg, #4c1d95, #1e1b4b)' }}
      />
      <motion.span
        className="absolute inset-0 rounded-full"
        animate={{ opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'linear-gradient(135deg, #e0e7ff, #f8fafc)' }}
      />

      {/* Sliding thumb */}
      <motion.span
        className="absolute top-0.5 w-5 h-5 rounded-full shadow-md flex items-center justify-center z-10
          dark:bg-slate-950 light:bg-white"
        animate={{ x: isDark ? 2 : 22 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <AnimatePresence mode="wait">
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ scale: 0, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, rotate: 30, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Moon size={11} className="text-violet-400" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ scale: 0, rotate: 30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, rotate: -30, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sun size={11} className="text-amber-500" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  );
}
