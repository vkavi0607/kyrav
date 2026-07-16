import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck, FiArrowRight, FiPhone } from 'react-icons/fi';
import useContactForm from '../hooks/useContactForm';

import SchemaMarkup from '../components/common/SchemaMarkup';

export default function Contact() {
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
        "name": "Contact",
        "item": "https://kyrav.com/contact"
      }
    ]
  };

  const {
    formData,
    submitted,
    loading,
    errorMsg,
    handleChange,
    handleSubmit,
    resetForm,
  } = useContactForm();

  return (
    <>
      <Helmet>
        <title>Contact Us | KYRAV</title>
        <meta name="description" content="Get in touch with Kyrav for direct project collaborations, questions, or web design proposals." />
        <link rel="canonical" href="https://kyrav.com/contact" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kyrav.com/contact" />
        <meta property="og:title" content="Contact Us | KYRAV" />
        <meta property="og:description" content="Get in touch with Kyrav for direct project collaborations, questions, or web design proposals." />
        <meta property="og:image" content="https://kyrav.com/logo.png" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us | KYRAV" />
        <meta name="twitter:description" content="Get in touch with Kyrav for direct project collaborations, questions, or web design proposals." />
        <meta name="twitter:image" content="https://kyrav.com/logo.png" />
      </Helmet>

      <SchemaMarkup schema={breadcrumbSchema} />

      <div className="bg-brand-bg text-brand-text min-h-screen pt-32 pb-24 px-4 md:px-8 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col">
          
          {/* Header Title Block */}
          <div className="text-center mb-16">
            <span className="small-label text-brand-primary mb-4 block">GET IN TOUCH</span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Contact Us
            </h1>
            <p className="text-brand-text text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Have a question, feedback, or want to discuss a new project collaboration? Drop us a message below.
            </p>
          </div>

          {/* Split Layout Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-start">
            
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28">
              <div>
                <span className="small-label text-brand-secondary mb-4 block">Direct Contact</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
                  Let's Discuss Your Project Goals.
                </h2>
                <p className="text-brand-text text-sm sm:text-base leading-relaxed">
                  We reply to all project inquiries and messages within 24 hours. Let's make something exceptional together.
                </p>
              </div>

              {/* Information Cards */}
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4 p-5 rounded-[24px] bg-brand-card border border-brand-border">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0 text-brand-primary">
                    <FiMail />
                  </div>
                  <div>
                    <div className="small-label text-[10px] text-brand-secondary mb-1">Email Address</div>
                    <a href="mailto:kyravwebstudio@gmail.com" className="text-base font-bold text-brand-heading hover:text-brand-primary transition">
                      kyravwebstudio@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-[24px] bg-brand-card border border-brand-border">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0 text-brand-primary">
                    <FiPhone />
                  </div>
                  <div>
                    <div className="small-label text-[10px] text-brand-secondary mb-1">Phone Number</div>
                    <a href="tel:8883094601" className="text-base font-bold text-brand-heading hover:text-brand-primary transition">
                      +91 88830 94601
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-[24px] bg-brand-card border border-brand-border">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0 text-brand-primary">
                    <FiMapPin />
                  </div>
                  <div>
                    <div className="small-label text-[10px] text-brand-secondary mb-1">Location</div>
                    <div className="text-base font-bold text-brand-heading">Coimbatore, Tamil Nadu, India</div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div>
                <span className="small-label text-brand-secondary mb-4 block">Follow Channels</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/vkavi0607"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center bg-brand-card text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-colors"
                  >
                    <FiGithub />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kaviyarasu-v-3853473a2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center bg-brand-card text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-colors"
                  >
                    <FiLinkedin />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 w-full">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-10 shadow-sm"
                  >
                    <h3 className="text-lg font-bold text-brand-heading mb-6">Send Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            id="contact-name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            id="contact-email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Subject *</label>
                        <input
                          type="text"
                          name="subject"
                          id="contact-subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Project Inquiry / Feedback"
                          className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Message *</label>
                        <textarea
                          name="message"
                          id="contact-message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Write your message here..."
                          className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full resize-none"
                        />
                      </div>
                      {errorMsg && (
                        <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-[12px]">
                          {errorMsg}
                        </div>
                      )}
                      <div className="pt-4">
                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-6 py-4 rounded-xl bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition shadow disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {loading ? 'Sending...' : 'Send Message'} <FiSend />
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-brand-card border border-brand-border rounded-2xl p-8 sm:p-12 text-center shadow-lg flex flex-col items-center gap-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-primary text-brand-bg flex items-center justify-center text-2xl shadow">
                      <FiCheck />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-brand-heading">Message Sent Successfully</h3>
                      <p className="text-sm sm:text-base text-brand-text max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out, {formData.name}! Your message has been received, and we'll get back to you within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="px-6 py-3 rounded-xl bg-brand-surface border border-brand-border hover:bg-brand-border text-brand-heading font-semibold text-sm transition mt-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
