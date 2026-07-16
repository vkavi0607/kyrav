import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import TechStackPreview from '../components/home/TechStackPreview';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function TechStack() {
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
        "name": "Tech Stack",
        "item": "https://kyrav.com/tech-stack"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Technology Stack & Workflow | KYRAV</title>
        <meta name="description" content="Discover the technologies, libraries, APIs, and hosting pipelines powering our frontend development." />
        <link rel="canonical" href="https://kyrav.com/tech-stack" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/tech-stack" />
        <meta property="og:title" content="Technology Stack & Workflow | KYRAV" />
        <meta property="og:description" content="Discover the technologies, libraries, APIs, and hosting pipelines powering our frontend development." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Technology Stack & Workflow | KYRAV" />
        <meta name="twitter:description" content="Discover the technologies, libraries, APIs, and hosting pipelines powering our frontend development." />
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
            <span className="small-label text-brand-primary mb-4 block">OUR TOOLKIT</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Modern Tech Stack
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Utilizing industry standards and robust APIs to engineer responsive, highly interactive web applications.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <TechStackPreview />
        <CTA />
      </motion.div>
    </>
  );
}
