import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import TestimonialsPreview from '../components/home/TestimonialsPreview';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Testimonials() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://kyrav.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Testimonials",
        "item": "https://kyrav.com/testimonials"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Client Testimonials & Reviews | KYRAV</title>
        <meta name="description" content="Read reviews, feedback, and success stories from clients who have collaborated with Kyrav." />
        <link rel="canonical" href="https://kyrav.com/testimonials" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/testimonials" />
        <meta property="og:title" content="Client Testimonials & Reviews | KYRAV" />
        <meta property="og:description" content="Read reviews, feedback, and success stories from clients who have collaborated with Kyrav." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Client Testimonials & Reviews | KYRAV" />
        <meta name="twitter:description" content="Read reviews, feedback, and success stories from clients who have collaborated with Kyrav." />
        <meta name="twitter:image" content="https://kyrav.com/logo.png" />
      </Helmet>

      <SchemaMarkup schema={breadcrumbSchema} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Banner Title Block */}
        <div className="pt-32 pb-16 px-4 md:px-8 border-b border-brand-border/40 text-center bg-brand-surface/20">
          <div className="max-w-3xl mx-auto">
            <span className="small-label text-brand-primary mb-4 block">FEEDBACK</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Client Testimonials
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Read success stories and detailed feedback from client partners across healthcare, creative, and branding businesses.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <TestimonialsPreview />
        <CTA />
      </motion.div>
    </>
  );
}
