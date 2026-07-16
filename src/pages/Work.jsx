import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import FeaturedWork from '../components/home/FeaturedWork';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Work() {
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
        "name": "Work",
        "item": "https://kyrav.com/work"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Selected Work & Case Studies | KYRAV</title>
        <meta name="description" content="View selected design and frontend development projects crafted by Kyrav, including live sites and detailed case study breakdowns." />
        <link rel="canonical" href="https://kyrav.com/work" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/work" />
        <meta property="og:title" content="Selected Work & Case Studies | KYRAV" />
        <meta property="og:description" content="View selected design and frontend development projects crafted by Kyrav, including live sites and detailed case study breakdowns." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Selected Work & Case Studies | KYRAV" />
        <meta name="twitter:description" content="View selected design and frontend development projects crafted by Kyrav, including live sites and detailed case study breakdowns." />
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
            <span className="small-label text-brand-primary mb-4 block">PORTFOLIO</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Selected Work
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Bespoke digital design presentations and frontend projects built with attention to detail and optimized performance.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <FeaturedWork />
        <CTA />
      </motion.div>
    </>
  );
}
