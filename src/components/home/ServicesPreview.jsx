import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPenTool, FiCode, FiBriefcase, FiLayout, FiZap, FiRefreshCw, FiArrowRight } from 'react-icons/fi';

export default function ServicesPreview() {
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
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 14 },
    },
  };

  const services = [
    {
      title: 'Website Design',
      desc: 'Thoughtfully designed interfaces that communicate your brand, engage visitors, and create memorable digital experiences.',
      icon: <FiPenTool className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-2',
    },
    {
      title: 'Frontend Development',
      desc: 'Responsive, scalable, and high-performance websites built using modern frontend technologies.',
      icon: <FiCode className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-1',
    },
    {
      title: 'Business Websites',
      desc: 'Professional websites designed to build trust, showcase services, and strengthen your online presence.',
      icon: <FiBriefcase className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-1',
    },
    {
      title: 'Portfolio Websites',
      desc: 'Elegant portfolio experiences that highlight your work and leave a lasting impression.',
      icon: <FiLayout className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-1',
    },
    {
      title: 'Landing Pages',
      desc: 'Conversion-focused landing pages crafted to support campaigns, products, and business growth.',
      icon: <FiZap className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-1',
    },
    {
      title: 'Website Redesign',
      desc: 'Transform outdated websites into modern, user-friendly experiences with improved performance and visual appeal.',
      icon: <FiRefreshCw className="text-2xl text-brand-primary" />,
      gridSpan: 'lg:col-span-2',
    },
  ];

  return (
    <section id="services" className="relative py-24 px-4 md:px-8 bg-brand-bg/50 border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Top Center Label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="small-label text-brand-primary mb-4 block"
        >
          OUR SERVICES
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading text-center leading-tight tracking-tight mb-6 max-w-2xl"
        >
          Digital Solutions Crafted for Modern Brands.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="text-brand-text text-center text-base sm:text-lg max-w-2xl leading-relaxed mb-16"
        >
          Every project is unique, and every solution is designed with purpose. Kyrav offers modern web design and frontend development services that combine creativity, performance, and functionality to help businesses establish a strong digital presence.
        </motion.p>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`p-8 rounded-[24px] bg-brand-surface border border-brand-border shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between min-h-[220px] ${service.gridSpan}`}
            >
              <div className={service.gridSpan.includes('col-span-2') ? 'md:flex md:items-start md:gap-8' : ''}>
                <div className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border/60 flex items-center justify-center mb-6 md:mb-0 md:flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <div className={service.gridSpan.includes('col-span-2') ? 'md:mt-0' : ''}>
                  <h3 className="text-xl font-bold text-brand-heading mb-3">{service.title}</h3>
                  <p className="text-sm text-brand-text leading-relaxed">{service.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Highlight Custom Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-[24px] bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-brand-heading mb-3">Need Something Custom?</h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              Every business has unique goals. Kyrav also provides tailored web solutions designed around your specific requirements, ensuring every project reflects your vision and delivers meaningful results.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/inquiry"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
            >
              Let's Talk <FiArrowRight />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
