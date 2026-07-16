import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiFigma, FiTerminal, FiGlobe, FiChevronRight, FiChevronDown } from 'react-icons/fi';

export default function TechStackPreview() {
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
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const categories = [
    {
      title: 'Frontend Development',
      desc: 'Building responsive and interactive user interfaces with modern web technologies.',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Tailwind CSS'],
      icon: <FiCode className="text-xl text-brand-primary" />,
    },
    {
      title: 'Design & Prototyping',
      desc: 'Creating thoughtful layouts and intuitive user experiences before development begins.',
      items: ['Figma', 'Adobe Photoshop', 'Canva'],
      icon: <FiFigma className="text-xl text-brand-primary" />,
    },
    {
      title: 'Development Tools',
      desc: 'Maintaining clean workflows, version control, and efficient collaboration.',
      items: ['Visual Studio Code', 'Git', 'GitHub'],
      icon: <FiTerminal className="text-xl text-brand-primary" />,
    },
    {
      title: 'Deployment & Hosting',
      desc: 'Fast, secure, and reliable deployment for modern web applications.',
      items: ['Vercel', 'Netlify'],
      icon: <FiGlobe className="text-xl text-brand-primary" />,
    },
  ];

  const workflowSteps = [
    'Research',
    'Wireframe',
    'UI Design',
    'Development',
    'Testing',
    'Deployment',
  ];

  return (
    <section id="tech-stack" className="relative py-24 px-4 md:px-8 bg-brand-bg border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            TECH STACK
          </motion.span>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            Modern Technologies.<br />Reliable Solutions.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-brand-text text-base sm:text-lg leading-relaxed"
          >
            Every website at Kyrav is built using carefully selected technologies that prioritize performance, scalability, maintainability, and user experience. From design to deployment, every tool plays a role in delivering reliable digital experiences that stand the test of time.
          </motion.p>
        </div>

        {/* Layout Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start mb-20">
          
          {/* Left Column (Tech Cards) */}
          <motion.div
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="p-6 rounded-[24px] bg-brand-card border border-brand-border/80 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border/60 flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-bold text-brand-heading">{cat.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-brand-text mb-4 leading-relaxed">{cat.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded bg-brand-surface/40 hover:scale-105 transition-transform duration-200 border border-brand-border/60 text-xs font-semibold text-brand-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column (Workflow Visualization) */}
          <div className="lg:col-span-4 bg-brand-surface/50 border border-brand-border p-8 rounded-2xl w-full">
            <h3 className="text-xl font-bold text-brand-heading mb-6 border-b border-brand-border pb-4">
              Our Workflow
            </h3>
            
            {/* Workflow List */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              {workflowSteps.map((step, idx) => (
                <React.Fragment key={step}>
                  <div className="flex items-center gap-3 py-2 px-4 rounded-[18px] bg-brand-card border border-brand-border/80 w-full max-w-[280px] lg:max-w-none shadow-sm hover:translate-x-1 transition-transform">
                    <span className="font-num text-brand-accent">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-bold text-brand-heading">{step}</span>
                  </div>
                  {idx < workflowSteps.length - 1 && (
                    <div className="flex justify-center items-center py-1">
                      {/* Vertical chevron for mobile & list view */}
                      <FiChevronDown className="text-brand-secondary text-lg animate-bounce" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-2xl bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-brand-heading mb-3">
              Technology Is Only Part of the Story.
            </h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              Great websites aren't built by tools alone—they're built through thoughtful planning, attention to detail, and a deep understanding of user experience. Technology empowers the process, but creativity and craftsmanship bring every project to life.
            </p>
          </div>
          <div className="flex-shrink-0">
            <a
              href="#work"
              className="inline-flex items-center justify-center px-6 py-4 rounded-lg bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
            >
              Explore My Work
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
