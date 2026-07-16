import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/work' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: 'easeInOut' }
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeInOut' }
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-bg/85 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2.5 text-xl font-black tracking-widest text-brand-heading">
              <img src="/logo.png" alt="Kyrav Logo" width="36" height="36" className="h-9 w-9 object-contain" />
              <span>KYRAV</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-semibold transition ${
                      isActive
                        ? 'text-brand-accent'
                        : 'text-brand-text hover:text-brand-heading hover:bg-brand-surface/55'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
          
          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/inquiry"
              className="inline-flex items-center gap-1.5 justify-center px-5 py-2.5 text-sm font-semibold rounded-[18px] text-brand-bg bg-brand-primary hover:bg-brand-secondary transition"
            >
              Start Your Project
            </Link>
          </div>

          {/* Mobile Right Block (Toggle & Menu Trigger) */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-heading hover:bg-brand-surface transition focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="lg:hidden bg-brand-bg border-t border-brand-border overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-semibold transition ${
                      isActive
                        ? 'bg-brand-surface text-brand-accent'
                        : 'text-brand-text hover:text-brand-heading hover:bg-brand-surface/50'
                      }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              
              <div className="pt-4 border-t border-brand-border/60">
                <Link
                  to="/inquiry"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center px-5 py-4 text-base font-semibold rounded-[18px] text-brand-bg bg-brand-primary hover:bg-brand-secondary transition"
                >
                  Start Your Project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
