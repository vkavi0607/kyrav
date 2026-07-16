import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiCpu, FiMaximize, FiTrendingUp } from 'react-icons/fi';

export default function AboutPreview() {
  // Animation configurations
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const quoteVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const features = [
    {
      icon: <FiCheckCircle className="text-brand-accent text-xl" />,
      title: 'Modern Design',
      desc: 'Beautiful, timeless interfaces designed with clarity, usability, and brand identity in mind.',
    },
    {
      icon: <FiMaximize className="text-brand-accent text-xl" />,
      title: 'Responsive Development',
      desc: 'Every website is optimized to deliver a seamless experience across desktop, tablet, and mobile devices.',
    },
    {
      icon: <FiCpu className="text-brand-accent text-xl" />,
      title: 'Performance First',
      desc: 'Fast-loading, SEO-friendly, and optimized websites that help businesses grow online.',
    },
    {
      icon: <FiTrendingUp className="text-brand-accent text-xl" />,
      title: 'Built For Growth',
      desc: 'Scalable websites designed to evolve alongside your business and future goals.',
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 md:px-8 bg-brand-bg overflow-hidden border-t border-brand-border/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
        
        {/* Left Side (Workspace Image) */}
        <motion.div
          className="lg:col-span-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
        >
          <div className="relative group">
            {/* Soft decorative shadow background element */}
            <div className="absolute -inset-2 rounded-2xl bg-brand-surface/70 filter blur-lg opacity-80 group-hover:opacity-100 transition-opacity -z-10" />
            <img
              src="/images/workspace.png"
              alt="Kyrav workspace featuring laptop, coffee and design notebooks"
              width="600"
              height="400"
              className="w-full h-auto object-cover rounded-xl shadow-xl border border-brand-border/80"
            />
          </div>
        </motion.div>

        {/* Right Side (Content Column) */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Section label */}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            ABOUT KYRAV
          </motion.span>

          {/* Heading */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            Designing More Than Websites.<br />Creating Digital Experiences That Matter.
          </motion.h2>

          {/* Description paragraphs */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-brand-text space-y-4 text-sm sm:text-base md:text-lg mb-8 leading-relaxed"
          >
            <p className="font-semibold text-brand-heading">
              Every business has a story worth telling, and your website should tell it beautifully.
            </p>
            <p>
              At Kyrav, we believe a website is more than just a digital presence—it's the foundation of your brand online. That's why we combine thoughtful design, modern development, and user-focused experiences to create websites that are both visually engaging and highly functional.
            </p>
            <p>
              Whether you're a startup, entrepreneur, creative professional, or growing business, every project is approached with care, creativity, and attention to detail. From the first conversation to the final launch, our goal is to build digital experiences that inspire confidence, strengthen your brand, and leave a lasting impression.
            </p>
          </motion.div>

          {/* Feature Cards Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feat, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="p-5 rounded-xl bg-brand-surface/40 border border-brand-border/60 hover:bg-brand-surface/75 hover:border-brand-border transition-colors duration-300"
              >
                <div className="mb-3">{feat.icon}</div>
                <h4 className="text-base font-bold text-brand-heading mb-2">{feat.title}</h4>
                <p className="text-xs sm:text-sm text-brand-text leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Highlighted Quote Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={quoteVariants}
            className="p-6 rounded-xl bg-brand-surface border border-brand-border text-center lg:text-left mb-8 shadow-inner"
          >
            <p className="text-sm sm:text-base italic text-brand-heading leading-relaxed mb-3">
              "Great websites don't happen by accident. They are carefully designed, thoughtfully developed, and built with purpose."
            </p>
            <span className="small-label text-brand-primary">
              — Kyrav
            </span>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              Learn More About Kyrav
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition-all transform hover:-translate-y-1"
            >
              View Our Work
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
