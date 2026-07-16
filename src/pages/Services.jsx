import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import ServicesPreview from '../components/home/ServicesPreview';
import Process from '../components/home/Process';
import CTA from '../components/home/CTA';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Services() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Web Design and Development",
    "provider": {
      "@type": "Organization",
      "name": "KYRAV",
      "url": "https://kyrav.com"
    },
    "areaServed": "IN",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Kyrav Catalog",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "UI/UX Design",
            "description": "Premium, minimal, and user-centered design systems with visual depth and animations."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Frontend Engineering",
            "description": "High-performance responsive development using React, Vite, and modern clean standards."
          }
        }
      ]
    }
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
        "name": "Services",
        "item": "https://kyrav.com/services"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Services | KYRAV Web Development</title>
        <meta name="description" content="Explore custom frontend development, interactive web design, landing pages, and website redesign services." />
        <link rel="canonical" href="https://kyrav.com/services" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/services" />
        <meta property="og:title" content="Services | KYRAV Web Development" />
        <meta property="og:description" content="Explore custom frontend development, interactive web design, landing pages, and website redesign services." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Services | KYRAV Web Development" />
        <meta name="twitter:description" content="Explore custom frontend development, interactive web design, landing pages, and website redesign services." />
        <meta name="twitter:image" content="https://kyrav.com/logo.png" />
      </Helmet>

      <SchemaMarkup schema={serviceSchema} />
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
            <span className="small-label text-brand-primary mb-4 block">WHAT WE DO</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Our Services
            </h1>
            <p className="text-brand-text text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Custom digital strategies, responsive interfaces, and optimized performance guidelines tailored for modern brands.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <ServicesPreview />
        <Process />
        <CTA />
      </motion.div>
    </>
  );
}
