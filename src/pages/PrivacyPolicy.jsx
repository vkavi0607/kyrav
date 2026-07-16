import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function PrivacyPolicy() {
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
        "name": "Privacy Policy",
        "item": "https://kyrav.com/privacy"
      }
    ]
  };

  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us, such as when you submit an inquiry, request a quote, or communicate with us. This may include your name, email address, phone number, company details, and project requirements."
    },
    {
      title: "2. How We Use Your Information",
      content: "We use the collected information to deliver and optimize our services, respond to inquiries, send project updates, process transactions, and send administrative notifications. We do not sell or lease your personal information to third parties."
    },
    {
      title: "3. Cookies & Tracking Technologies",
      content: "We may use cookies, web beacons, and similar tracking technologies to analyze site traffic, personalize content, and understand user behavior. You can manage cookies through your browser settings, though disabling them may affect some site features."
    },
    {
      title: "4. Third-Party Integrations",
      content: "Our website may integrate with third-party service providers (such as analytics, hosting, and communication services). These providers only access your data to perform specific tasks on our behalf and are obligated not to disclose or use it for other purposes."
    },
    {
      title: "5. Data Security & Retention",
      content: "We implement robust technical and organizational measures to safeguard your personal data. We retain your information only as long as necessary to fulfill the purposes outlined in this policy or to comply with legal obligations."
    },
    {
      title: "6. Your Privacy Rights",
      content: "Depending on your location, you may have the right to access, correct, update, or request deletion of your personal information. To exercise these rights, please contact us at kyravwebstudio@gmail.com."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Privacy Policy | KYRAV</title>
        <meta name="description" content="Privacy Policy and data protection terms for Kyrav digital services." />
        <link rel="canonical" href="https://kyrav.com/privacy" />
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
          <span className="small-label text-brand-accent mb-4 block">LEGAL & PRIVACY</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-brand-text text-sm sm:text-base leading-relaxed max-w-xl">
            Last updated: July 2026. Learn how we handle, store, and protect your personal information at Kyrav.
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
          <h3 className="text-lg font-bold text-brand-heading mb-2">Have Questions?</h3>
          <p className="text-brand-text text-sm mb-4">
            If you have any questions or concerns about our privacy practices, please get in touch.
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
