import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function FAQPreview() {
  const [activeIdx, setActiveIdx] = useState(0);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const faqs = [
    {
      q: 'How long does a typical website project take?',
      a: 'Most websites are completed within 2 to 4 weeks, depending on the project\'s size, complexity, and the availability of content and feedback. Larger or custom projects may require additional time.',
    },
    {
      q: 'Will my website be fully responsive?',
      a: 'Absolutely. Every website is designed and developed to provide a seamless experience across desktops, tablets, and mobile devices.',
    },
    {
      q: 'Can you redesign my existing website?',
      a: 'Yes. Kyrav specializes in redesigning outdated websites, improving their visual appearance, usability, performance, and overall user experience while preserving your brand identity.',
    },
    {
      q: 'Which technologies do you use?',
      a: 'We build websites using modern technologies including React, HTML5, CSS3, JavaScript, Tailwind CSS, Git, GitHub, Figma, and Vercel, ensuring your website is fast, scalable, and easy to maintain.',
    },
    {
      q: 'Do you provide support after launch?',
      a: 'Yes. Post-launch support is available for updates, maintenance, performance improvements, bug fixes, and technical assistance to keep your website running smoothly.',
    },
    {
      q: 'How do we get started?',
      a: 'Simply submit a project inquiry through the website or contact Kyrav directly. We\'ll discuss your goals, understand your requirements, and guide you through the entire process—from planning to launch.',
    },
  ];

  return (
    <section id="faq" className="relative py-24 px-4 md:px-8 bg-brand-bg border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            FREQUENTLY ASKED QUESTIONS
          </motion.span>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            Everything You Need to Know.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-brand-text text-base sm:text-lg leading-relaxed"
          >
            Choosing the right web design partner is an important decision. Here are answers to some of the most common questions about our process, timelines, pricing, and support.
          </motion.p>
        </div>

        {/* Magazine-Style Split Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-start mb-20">
          
          {/* Left Column: Navigation List of Questions */}
          <div className="lg:col-span-6 flex flex-col gap-3 w-full">
            {faqs.map((faq, index) => {
              const isActive = activeIdx === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveIdx(index)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-brand-surface border-brand-primary/80 shadow-sm'
                      : 'bg-brand-card border-brand-border/80 hover:bg-brand-surface/20'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-num text-sm transition-colors ${isActive ? 'text-brand-primary' : 'text-brand-secondary'}`}>
                      0{index + 1}.
                    </span>
                    <span className={`text-base font-bold transition-colors ${isActive ? 'text-brand-heading' : 'text-brand-text group-hover:text-brand-heading'}`}>
                      {faq.q}
                    </span>
                  </div>
                  <FiArrowRight className={`text-sm transition-all ${
                    isActive ? 'text-brand-primary translate-x-0' : 'text-brand-secondary -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Persistent Answer Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-brand-card rounded-[24px] p-8 md:p-10 border border-brand-border/90 shadow-sm min-h-[280px] flex flex-col justify-between"
              >
                <div>
                  <span className="small-label text-brand-secondary mb-4 block">
                    Question 0{activeIdx + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-heading mb-6 leading-tight">
                    {faqs[activeIdx].q}
                  </h3>
                  <p className="text-sm sm:text-base text-brand-text leading-relaxed">
                    {faqs[activeIdx].a}
                  </p>
                </div>
                
                {/* Subtle visual signature element */}
                <div className="border-t border-brand-border/40 pt-6 mt-8 flex justify-between items-center text-xs text-brand-secondary/80 uppercase font-semibold tracking-wider">
                  <Link to="/contact" className="hover:text-brand-accent transition-colors duration-150">Help Desk Support</Link>
                  <span>Kyrav FAQ</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-[24px] bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-brand-heading mb-3">Still Have Questions?</h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              If you couldn't find the answer you were looking for, feel free to get in touch. We'd be happy to discuss your project, answer your questions, and help you find the right solution.
            </p>
          </div>
          <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-4 rounded-[18px] bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition-all transform hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
            <Link
              to="/inquiry"
              className="inline-flex items-center justify-center px-6 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
            >
              Start a Project
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
