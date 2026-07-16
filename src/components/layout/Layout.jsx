import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children }) {
  const whatsappNumber = '918883094601';
  const whatsappMessage = encodeURIComponent("Hello Kyrav, I'm interested in starting a project!");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  const [showBubble, setShowBubble] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    // Proactively show the cold message popup after 3 seconds
    const timer = setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg text-brand-text font-sans antialiased relative">
      <Navbar />
      <main className="flex-grow">
        {children || <Outlet />}
      </main>
      <Footer />

      {/* Cold Message Popup Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-24 right-8 z-50 max-w-[280px] bg-brand-card border border-brand-border p-4 rounded-[20px] shadow-2xl flex flex-col gap-2"
          >
            {/* Close Button */}
            <button
              onClick={() => setShowBubble(false)}
              className="absolute top-3 right-3 text-brand-secondary hover:text-brand-heading transition-colors"
              aria-label="Close chat invitation"
            >
              <FiX className="text-xs" />
            </button>

            {/* Message Body */}
            <div className="flex gap-2.5 pr-4">
              <span className="text-base select-none">👋</span>
              <p className="text-xs text-brand-heading font-semibold leading-relaxed">
                Hey! Ready to build something exceptional? Let's discuss your project on WhatsApp.
              </p>
            </div>

            {/* Direct Trigger Link */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-end text-[10px] font-bold uppercase tracking-widest text-brand-accent hover:underline mt-1 mr-1"
            >
              Start Chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Unique Circular WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-brand-heading border border-brand-border text-brand-accent shadow-2xl hover:scale-110 hover:rotate-6 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing gold indicator dot */}
        <span className="absolute inset-0 rounded-full bg-brand-accent/20 opacity-40 animate-ping pointer-events-none"></span>
        
        {/* WhatsApp Icon */}
        <FaWhatsapp className="text-3xl text-brand-accent group-hover:scale-105 transition-transform duration-300" />
      </a>
    </div>
  );
}
