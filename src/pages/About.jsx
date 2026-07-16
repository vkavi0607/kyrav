import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import AboutPreview from '../components/home/AboutPreview';
import WhyChoose from '../components/home/WhyChoose';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function About() {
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
        "name": "About",
        "item": "https://kyrav.com/about"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>About | KYRAV Design & Engineering</title>
        <meta name="description" content="Discover the story, design philosophy, craftsmanship values, and professional history behind Kyrav." />
        <link rel="canonical" href="https://kyrav.com/about" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/about" />
        <meta property="og:title" content="About | KYRAV Design & Engineering" />
        <meta property="og:description" content="Discover the story, design philosophy, craftsmanship values, and professional history behind Kyrav." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About | KYRAV Design & Engineering" />
        <meta name="twitter:description" content="Discover the story, design philosophy, craftsmanship values, and professional history behind Kyrav." />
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
            <span className="small-label text-brand-primary mb-4 block">OUR STORY</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              About Kyrav
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Combining visual artistry with clean frontend engineering to craft memorable digital stories.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <AboutPreview />
        <WhyChoose />
        <CTA />
      </motion.div>
    </>
  );
}
