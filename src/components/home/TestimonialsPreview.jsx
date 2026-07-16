import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

export default function TestimonialsPreview() {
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

  const starVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 120, delay: 0.1 },
    },
  };

  const reviews = [
    {
      name: 'Arun Prasath',
      role: 'Business Portfolio Owner',
      projectType: 'Business Portfolio',
      review: 'Working with Kyrav was a seamless experience from start to finish. The communication was excellent, every detail was carefully considered, and the final website exceeded my expectations. The design feels modern, responsive, and perfectly represents my brand.',
      initials: 'AP',
    },
    {
      name: 'Ashmija S.R',
      role: 'Founder Ashmija in color',
      projectType: 'Creative Business',
      review: 'Kyrav transformed my ideas into a beautiful digital experience. The website not only looks elegant but also provides an intuitive user experience across every device. I couldn\'t be happier with the final outcome.',
      initials: 'AS',
    },
    {
      name: 'Dental Clinic Team',
      role: 'Healthcare Administration',
      projectType: 'Healthcare Website',
      review: 'Our new website has completely elevated our online presence. The layout is clean, the performance is excellent, and patients now find it much easier to explore our services and contact us. Highly recommended.',
      initials: 'DC',
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 px-4 md:px-8 bg-brand-bg/50 border-t border-brand-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="small-label text-brand-primary mb-4 block"
          >
            CLIENT TESTIMONIALS
          </motion.span>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6"
          >
            Trusted by Clients.<br />Driven by Results.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-brand-text text-base sm:text-lg leading-relaxed"
          >
            Every project is built on collaboration, trust, and attention to detail. Here's what clients have to say about working with Kyrav and the impact our websites have had on their businesses.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="bg-brand-card rounded-[24px] p-8 border border-brand-border/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div key={i} variants={starVariants}>
                      <FiStar className="text-brand-accent fill-brand-accent text-sm" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm sm:text-base text-brand-text leading-relaxed italic mb-8">
                  "{rev.review}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="flex items-center gap-4 border-t border-brand-border/40 pt-6">
                {/* Custom Initials Avatar */}
                <div className="w-12 h-12 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-sm text-brand-primary font-num">
                  {rev.initials}
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-brand-heading">{rev.name}</h4>
                  <div className="flex items-center gap-1.5 text-xs text-brand-secondary font-semibold uppercase tracking-wider">
                    <span>{rev.role}</span>
                    <span className="text-brand-border/80">•</span>
                    <span className="text-brand-primary">{rev.projectType}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUp}
          className="w-full rounded-2xl bg-brand-surface border border-brand-border p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-heading mb-3">
              Building Long-Term Partnerships.
            </h3>
            <p className="text-sm sm:text-base text-brand-text max-w-xl leading-relaxed">
              Every successful project is built on communication, transparency, and shared goals. At Kyrav, the focus isn't just on delivering a website—it's on creating lasting relationships through exceptional work and reliable support.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/inquiry"
              className="inline-flex items-center justify-center px-6 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-0.5 shadow"
            >
              Start Your Project
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
