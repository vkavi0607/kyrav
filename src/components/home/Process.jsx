import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMessageCircle, FiTrendingUp, FiFigma, FiCpu, FiCheckSquare, FiSend, FiArrowRight } from 'react-icons/fi';

export default function Process() {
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
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 14 },
    },
  };

  const steps = [
    {
      num: '01',
      title: 'Discovery',
      desc: 'Every project begins with understanding your business, audience, and goals. Through meaningful conversations, we gather the insights needed to create a website that truly represents your vision.',
      icon: <FiMessageCircle className="text-xl text-brand-primary" />,
    },
    {
      num: '02',
      title: 'Strategy & Planning',
      desc: 'A clear roadmap is created by defining the website structure, user journey, content organization, and project timeline before any design work begins.',
      icon: <FiTrendingUp className="text-xl text-brand-primary" />,
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Modern, user-centered interfaces are crafted with careful attention to layout, typography, color, spacing, and accessibility to ensure every interaction feels natural and engaging.',
      icon: <FiFigma className="text-xl text-brand-primary" />,
    },
    {
      num: '04',
      title: 'Development',
      desc: 'Using modern technologies and clean coding practices, the approved designs are transformed into fast, responsive, and scalable websites that perform beautifully across all devices.',
      icon: <FiCpu className="text-xl text-brand-primary" />,
    },
    {
      num: '05',
      title: 'Testing & Optimization',
      desc: 'Before launch, every page is thoroughly tested for responsiveness, performance, browser compatibility, accessibility, and overall user experience to ensure a flawless final product.',
      icon: <FiCheckSquare className="text-xl text-brand-primary" />,
    },
    {
      num: '06',
      title: 'Launch & Support',
      desc: 'Once everything is approved, the website is deployed and optimized for production. Ongoing support is available to help keep your website updated, secure, and performing at its best.',
      icon: <FiSend className="text-xl text-brand-primary" />,
    },
  ];

  return (
    <section id="process" className="relative py-24 px-4 md:px-8 bg-brand-bg/50 border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            OUR PROCESS
          </motion.span>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            A Clear Process.<br />Exceptional Results.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-brand-text text-base sm:text-lg leading-relaxed"
          >
            Every successful website begins with a well-defined process. At Kyrav, we combine strategy, creativity, and modern development practices to ensure every project is delivered with clarity, quality, and attention to detail.
          </motion.p>
        </div>

        {/* Timeline Grid */}
        {/* Desktop: Horizontal flex row scrollable or 3x2 grid. Let's make it a 3-column grid for desktop so it fits elegantly on the screen without overflow, and vertical stack on mobile */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-20 relative"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Subtle line background details */}
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-[1px] bg-brand-border -z-10" />

          {steps.map((step) => (
            <motion.div
              key={step.num}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group bg-brand-card rounded-[24px] p-8 border border-brand-border/80 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-num text-brand-accent/50 group-hover:text-brand-accent transition-colors">
                  {step.num}
                </span>
                <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border/60 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-heading mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-text leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Highlight Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-2xl bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-brand-heading mb-3">Every Detail Matters.</h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              From the very first sketch to the final deployment, every decision is made with quality, performance, and your long-term success in mind.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/inquiry"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
            >
              Let's Build Together <FiArrowRight />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
