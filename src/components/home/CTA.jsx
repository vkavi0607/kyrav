import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

export default function CTA() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  const floatAnimation = {
    x: [0, 15, -10, 0],
    y: [0, -20, 15, 0],
    transition: {
      duration: 12,
      repeat: Infinity,
      repeatType: 'mirror',
      ease: 'easeInOut',
    },
  };

  const badges = [
    'Modern Design',
    'Responsive Development',
    'Performance Optimized',
    'Ongoing Support',
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 bg-brand-bg overflow-hidden border-t border-brand-border/40 flex items-center justify-center">
      {/* Background abstract shapes */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-brand-accent/20 filter blur-3xl -z-10 -top-10 -left-10"
        animate={floatAnimation}
      />
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-brand-surface/75 filter blur-3xl -z-10 -bottom-10 -right-10"
        animate={floatAnimation}
      />

      <div className="max-w-5xl w-full">
        {/* Main CTA Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="relative bg-brand-surface border border-brand-border/90 rounded-[32px] p-8 md:p-16 text-center shadow-xl overflow-hidden"
        >
          {/* Subtle overlay texture inside the card */}
          <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay bg-repeat bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4=')]" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            
            {/* Small Label */}
            <span className="small-label text-brand-primary mb-6 block">
              LET'S CREATE SOMETHING EXCEPTIONAL
            </span>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-heading leading-tight tracking-tight mb-6">
              Your Next Great Website Starts Here.
            </h2>

            {/* Description */}
            <p className="text-brand-text text-sm sm:text-base md:text-lg leading-relaxed mb-10">
              Every successful project begins with a conversation.<br /><br />
              Whether you're launching a new business, refreshing an existing website, or bringing a new idea to life, Kyrav is here to help you create a digital experience that is beautiful, functional, and built to perform.<br /><br />
              Let's turn your vision into a website that not only looks exceptional but also delivers meaningful results for your business.
            </p>

            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto justify-center">
              <Link
                to="/inquiry"
                className="inline-flex items-center justify-center px-8 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                Start Your Project
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-[18px] bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition-all transform hover:-translate-y-1"
              >
                Schedule a Free Consultation
              </Link>
            </div>

            {/* Trust Indicators */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 border-t border-brand-border/60 pt-8 w-full justify-items-center"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {badges.map((badge) => (
                <motion.div
                  key={badge}
                  variants={badgeVariants}
                  className="flex items-center gap-1.5 text-xs font-bold text-brand-primary uppercase tracking-wide"
                >
                  <FiCheck className="text-brand-accent text-sm" />
                  {badge}
                </motion.div>
              ))}
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
