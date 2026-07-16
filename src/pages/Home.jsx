import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import AboutPreview from '../components/home/AboutPreview';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyChoose from '../components/home/WhyChoose';
import FeaturedWork from '../components/home/FeaturedWork';
import Process from '../components/home/Process';
import TechStackPreview from '../components/home/TechStackPreview';
import TestimonialsPreview from '../components/home/TestimonialsPreview';
import FAQPreview from '../components/home/FAQPreview';
import CTA from '../components/home/CTA';import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Home() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "KYRAV",
    "url": "https://kyrav.com",
    "logo": "https://kyrav.com/logo.png",
    "sameAs": [
      "https://github.com/vkavi0607"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918883094601",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "ta"]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "KYRAV",
    "url": "https://kyrav.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://kyrav.com/work?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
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
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>KYRAV | Where Confidence Meets Creativity</title>
        <meta name="description" content="Explore Kyrav's professional agency-level design and web development portfolio showcasing premium case studies, services, and modern tech stacks." />
        <link rel="canonical" href="https://kyrav.com" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com" />
        <meta property="og:title" content="KYRAV | Where Confidence Meets Creativity" />
        <meta property="og:description" content="Explore Kyrav's professional agency-level design and web development portfolio showcasing premium case studies, services, and modern tech stacks." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />
        <meta property="og:site_name" content="KYRAV" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://kyrav.com" />
        <meta name="twitter:title" content="KYRAV | Where Confidence Meets Creativity" />
        <meta name="twitter:description" content="Explore Kyrav's professional agency-level design and web development portfolio showcasing premium case studies, services, and modern tech stacks." />
        <meta name="twitter:image" content="https://kyrav.com/logo.png" />
        
        <meta name="theme-color" content="#050505" />
      </Helmet>

      <SchemaMarkup schema={orgSchema} />
      <SchemaMarkup schema={websiteSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <WhyChoose />
      <FeaturedWork />
      <Process />
      <TechStackPreview />
      <TestimonialsPreview />
      <FAQPreview />
      <CTA />
    </>
  );
}
