import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Terms() {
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
        "name": "Terms",
        "item": "https://kyrav.com/terms"
      }
    ]
  };

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using our website and services, you agree to comply with and be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services."
    },
    {
      title: "2. Scope of Services",
      content: "Kyrav specializes in designing and developing premium websites, user interfaces, and custom web applications. The specific scope, timeline, deliverables, and costs for any project will be outlined in a separate Statement of Work (SOW) or project contract signed by both parties."
    },
    {
      title: "3. Intellectual Property Rights",
      content: "All design materials, custom source code, assets, and documentation produced during a project remain the intellectual property of Kyrav until full payment is received. Upon final settlement of invoices, all rights and ownership of the agreed deliverables transfer completely to the client."
    },
    {
      title: "4. Client Responsibilities",
      content: "To maintain project timelines, clients must provide necessary content, branding assets, feedback, and approvals in a timely manner. Delays in providing materials may result in project schedule adjustments."
    },
    {
      title: "5. Fees, Payments & Refunds",
      content: "Project pricing is custom-tailored based on client requirements. Payments are usually structured in milestones (e.g., deposit, design approval, development completion). Due to the custom, service-oriented nature of our work, deposit payments are non-refundable."
    },
    {
      title: "6. Limitation of Liability",
      content: "Kyrav shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our services, or from unauthorized access to your transmissions or data."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Terms & Conditions | KYRAV</title>
        <meta name="description" content="Terms of service and project engagement guidelines for Kyrav website clients." />
        <link rel="canonical" href="https://kyrav.com/terms" />
      </Helmet>

      <SchemaMarkup schema={breadcrumbSchema} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-5xl mx-auto"
      >
        {/* Header Block */}
        <div className="border-b border-brand-border/40 pb-12 mb-16 text-center md:text-left">
          <span className="small-label text-brand-accent mb-4 block">LEGAL AGREEMENT</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-brand-text text-sm sm:text-base leading-relaxed max-w-xl">
            Last updated: July 2026. Please read these terms carefully before starting a project with us.
          </p>
        </div>

        {/* Sections Grid/List */}
        <div className="flex flex-col gap-12">
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-brand-surface/40 border border-brand-border/40 p-6 md:p-8 rounded-2xl hover:border-brand-accent/25 transition-all duration-300"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-brand-heading mb-4">
                {section.title}
              </h2>
              <p className="text-brand-text text-sm sm:text-base leading-relaxed">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Contact Note */}
        <div className="mt-16 bg-brand-card border border-brand-border p-8 rounded-2xl text-center">
          <h3 className="text-lg font-bold text-brand-heading mb-2">Need Clarification?</h3>
          <p className="text-brand-text text-sm mb-4">
            If you have questions regarding any of these terms, please feel free to reach out to us.
          </p>
          <a
            href="mailto:kyravwebstudio@gmail.com"
            className="inline-block text-brand-accent font-bold hover:underline"
          >
            kyravwebstudio@gmail.com
          </a>
        </div>
      </motion.div>
    </>
  );
}
