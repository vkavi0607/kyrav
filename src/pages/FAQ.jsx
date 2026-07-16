import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import FAQPreview from '../components/home/FAQPreview';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long does a typical website project take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most websites are completed within 2 to 4 weeks, depending on the project's size, complexity, and the availability of content and feedback."
        }
      },
      {
        "@type": "Question",
        "name": "Will my website be fully responsive?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Every website is designed and developed to provide a seamless experience across desktops, tablets, and mobile devices."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer post-launch maintenance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide ongoing support, performance checks, security audits, and content updates to keep your website running at peak health."
        }
      }
    ]
  };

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
        "name": "FAQ",
        "item": "https://kyrav.com/faq"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | KYRAV</title>
        <meta name="description" content="Find quick answers to common questions regarding our process, design systems, timelines, and post-launch maintenance support." />
        <link rel="canonical" href="https://kyrav.com/faq" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/faq" />
        <meta property="og:title" content="Frequently Asked Questions | KYRAV" />
        <meta property="og:description" content="Find quick answers to common questions regarding our process, design systems, timelines, and post-launch maintenance support." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frequently Asked Questions | KYRAV" />
        <meta name="twitter:description" content="Find quick answers to common questions regarding our process, design systems, timelines, and post-launch maintenance support." />
        <meta name="twitter:image" content="https://kyrav.com/logo.png" />
      </Helmet>

      <SchemaMarkup schema={faqSchema} />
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
            <span className="small-label text-brand-primary mb-4 block">HELP DESK</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              FAQs
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Clear, transparent answers about our project cycles, payment structures, performance budgets, and ongoing technical support.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <FAQPreview />
        <CTA />
      </motion.div>
    </>
  );
}
