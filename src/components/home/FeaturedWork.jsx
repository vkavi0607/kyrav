import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiExternalLink, FiArrowRight } from 'react-icons/fi';

export default function FeaturedWork() {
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
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 60, damping: 14 },
    },
  };

  const projects = [
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio',
      category: 'Portfolio Website',
      desc: 'A modern personal portfolio designed to showcase skills, projects, and professional achievements through elegant layouts, smooth interactions, and responsive design.',
      img: '/images/projects/portfolio.png',
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://vkavi0607.github.io/arun-prasath/',
      caseStudyUrl: '/work/personal-portfolio',
    },
    {
      id: 'ashmi-jain',
      title: 'Ashmija in Color',
      category: 'Creative Business',
      desc: 'A sophisticated website designed to showcase creative services through strong visual storytelling, modern branding, and a seamless browsing experience.',
      img: '/images/projects/ashmijain.png',
      tags: ['React', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://ashmijaincolorin.vercel.app/',
      caseStudyUrl: '/work/ashmi-jain',
    },
    {
      id: 'photography-portfolio',
      title: 'Photography Portfolio',
      category: 'Photography',
      desc: 'A visually immersive portfolio focused on highlighting photography through clean layouts, elegant galleries, and distraction-free browsing.',
      img: '/images/projects/photography.png',
      tags: ['React', 'CSS', 'Responsive Design'],
      liveUrl: 'https://photography-three-bice.vercel.app/',
      caseStudyUrl: '/work/photography-portfolio',
    },
    {
      id: 'dental-clinic',
      title: 'Dental Clinic Website',
      category: 'Healthcare',
      desc: 'A professional healthcare website designed to improve accessibility, build patient trust, and present services with clarity and confidence.',
      img: '/images/projects/dental.png',
      tags: ['React', 'Tailwind CSS', 'SEO'],
      liveUrl: 'https://dental-blue-iota.vercel.app/',
      caseStudyUrl: '/work/dental-clinic',
    },
  ];

  return (
    <section id="work" className="relative py-24 px-4 md:px-8 bg-brand-bg border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            FEATURED WORK
          </motion.span>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            Selected Projects.<br />Crafted with Purpose.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-brand-text text-base sm:text-lg leading-relaxed"
          >
            Every project tells a different story. From personal brands to business websites, each experience is thoughtfully designed to solve real problems, reflect unique identities, and deliver exceptional user experiences.
          </motion.p>
        </div>

        {/* Alternating Portfolio Layout */}
        <motion.div
          className="flex flex-col gap-12 lg:gap-16 w-full mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="group bg-brand-card rounded-[24px] overflow-hidden border border-brand-border/80 hover:shadow-xl transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 items-center"
              >
                {/* Project Card Image Container */}
                <div className={`relative overflow-hidden aspect-[16/10] rounded-2xl border border-brand-border/40 lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <img
                    src={project.img}
                    alt={project.title}
                    width="800"
                    height="500"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-brand-bg/90 backdrop-blur-sm border border-brand-border/85 text-xs font-semibold text-brand-primary">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className={`flex flex-col justify-between h-full lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-brand-heading mb-4 group-hover:text-brand-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-brand-text leading-relaxed mb-6">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded bg-brand-surface/40 hover:bg-brand-surface/85 transition-colors border border-brand-border/60 text-xs font-medium text-brand-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions buttons */}
                    <div className="flex items-center gap-6 border-t border-brand-border/40 pt-6">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-primary hover:text-brand-secondary transition"
                      >
                        Live Demo <FiExternalLink className="text-xs" />
                      </a>
                      <a
                        href={project.caseStudyUrl}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-brand-heading hover:text-brand-primary transition"
                      >
                        Case Study <FiArrowRight className="text-xs" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-2xl bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-heading mb-3">
              Every Project Starts with a Conversation.
            </h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              Whether you're launching a new business, refreshing an existing website, or building something entirely new, Kyrav is ready to transform your ideas into meaningful digital experiences.
            </p>
          </div>
          <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              to="/work"
              className="inline-flex items-center justify-center px-6 py-4 rounded-[18px] bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition-all transform hover:-translate-y-0.5"
            >
              View All Work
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
