import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGrid, FiSmartphone, FiActivity, FiLayers, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';

export default function WhyChoose() {
  // Animation configs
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
        staggerChildren: 0.08,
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

  const features = [
    {
      title: 'Thoughtful Design',
      desc: 'Every layout is designed with purpose, ensuring beauty and usability work together seamlessly.',
      icon: <FiGrid className="text-xl text-brand-primary" />,
    },
    {
      title: 'Responsive Experience',
      desc: 'Websites that look and perform flawlessly across desktops, tablets, and mobile devices.',
      icon: <FiSmartphone className="text-xl text-brand-primary" />,
    },
    {
      title: 'Performance First',
      desc: 'Optimized for speed, accessibility, SEO, and smooth user experiences.',
      icon: <FiActivity className="text-xl text-brand-primary" />,
    },
    {
      title: 'Clean Development',
      desc: 'Maintainable, scalable, and modern code built using industry best practices.',
      icon: <FiLayers className="text-xl text-brand-primary" />,
    },
    {
      title: 'Transparent Collaboration',
      desc: 'Clear communication, regular updates, and a collaborative process from start to finish.',
      icon: <FiMessageSquare className="text-xl text-brand-primary" />,
    },
    {
      title: 'Future Ready',
      desc: 'Flexible websites built to support your business as it grows and evolves.',
      icon: <FiTrendingUp className="text-xl text-brand-primary" />,
    },
  ];

  return (
    <section id="why-choose" className="relative py-24 px-4 md:px-8 bg-brand-bg border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start mb-20">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="small-label text-brand-primary mb-4 block"
            >
              WHY CHOOSE KYRAV
            </motion.span>
            
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
            >
              More Than a Website.<br />A Digital Experience Built to Last.
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-brand-text space-y-4 text-sm sm:text-base md:text-lg mb-8 leading-relaxed"
            >
              <p>
                A great website is more than beautiful visuals. It's about creating an experience that reflects your brand, builds trust, and delivers results.
              </p>
              <p>
                At Kyrav, every project is approached with strategy, creativity, and precision. From the first conversation to the final launch, every detail is carefully considered to ensure your website is modern, responsive, fast, and designed to grow with your business.
              </p>
              <p>
                We don't believe in one-size-fits-all solutions. Every website is crafted with purpose, tailored to your goals, and built to leave a lasting impression.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
            >
              <Link
                to="/inquiry"
                className="inline-flex items-center justify-center px-6 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
              >
                Start Your Project
              </Link>
            </motion.div>
          </div>

          {/* Right Column (Grid of Feature Cards) */}
          <motion.div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {features.map((feat, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-brand-surface border border-brand-border hover:bg-brand-surface/70 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-bg border border-brand-border/60 flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-heading mb-2">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-brand-text leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Bottom Statistics Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-brand-border/65 pt-12 text-center"
        >
          <div>
            <div className="text-4xl sm:text-5xl font-num text-brand-primary">4+</div>
            <div className="small-label text-brand-text/90 mt-2">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-num text-brand-primary">100%</div>
            <div className="small-label text-brand-text/90 mt-2">Responsive Websites</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-num text-brand-primary">Modern</div>
            <div className="small-label text-brand-text/90 mt-2">Development Workflow</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-num text-brand-primary">Client First</div>
            <div className="small-label text-brand-text/90 mt-2">Approach</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
