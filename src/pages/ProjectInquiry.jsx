import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiArrowLeft, FiCheck, FiUpload, FiSend, FiGrid, FiDollarSign, FiClock } from 'react-icons/fi';
import { supabase } from '../lib/supabaseClient';
import SchemaMarkup from '../components/common/SchemaMarkup';

export default function ProjectInquiry() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: 'Business Website',
    description: '',
    budget: '',
    currency: 'USD',
    timeline: '1-2 Months',
    references: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelect = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < 5) setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const { error } = await supabase
        .from('project_inquiries')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            company: formData.company,
            phone: formData.phone,
            project_type: formData.projectType,
            description: formData.description,
            budget: `${formData.currency} ${formData.budget}`,
            timeline: formData.timeline,
            references: formData.references,
          },
        ]);

      if (error) {
        throw error;
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Error inserting project inquiry:', err);
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const projectTypes = [
    'Portfolio Website',
    'Landing Page',
    'Business Website',
    'Website Redesign',
    'Custom Web App',
  ];

  const currencies = [
    'USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD', 'SGD', 'CHF', 'MYR', 'JPY',
    'CNY', 'NZD', 'ZAR', 'AED', 'SAR', 'BRL', 'RUB', 'KRW', 'MXN', 'IDR',
    'TRY', 'THB', 'VND', 'PHP', 'ARS', 'BGN', 'BHD', 'BND', 'BOB', 'CLP',
    'COP', 'CZK', 'DKK', 'EGP', 'FJD', 'HKD', 'HUF', 'ILS', 'ISK', 'JMD',
    'JOD', 'KES', 'KWD', 'KZT', 'LBP', 'LKR', 'MAD', 'MUR', 'NAD', 'NGN',
    'NOK', 'NPR', 'OMR', 'PAB', 'PEN', 'PKR', 'PLN', 'QAR', 'RON', 'RSD',
    'SEK', 'TWD', 'TZS', 'UAH', 'UGX', 'UYU', 'UZS', 'VEF', 'XAF', 'XOF'
  ].sort();

  const timelines = [
    'Urgent (< 2 weeks)',
    '1-2 Months',
    '2-3 Months',
    'Flexible',
  ];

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
        "name": "Project Inquiry",
        "item": "https://kyrav.com/inquiry"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Project Inquiry | KYRAV</title>
        <meta name="description" content="Tell us about your project, timeline, budget, and design requirements to request a proposal." />
        <link rel="canonical" href="https://kyrav.com/inquiry" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <SchemaMarkup schema={breadcrumbSchema} />

      <div className="bg-brand-bg text-brand-text min-h-screen pt-32 pb-24 px-4 md:px-8 font-sans">
        <div className="max-w-3xl mx-auto">
          
          {/* Header Block */}
          <div className="text-center mb-12">
            <span className="small-label text-brand-primary mb-4 block">START A PROJECT</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-4">
              Project Inquiry
            </h1>
            <p className="text-brand-text text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              Tell us about your upcoming project goals, budget, and timeline, and we'll draft a custom proposal.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-brand-card border border-brand-border rounded-[24px] p-6 sm:p-10 shadow-sm relative overflow-hidden"
              >
                {/* Progress Indicators */}
                <div className="flex justify-between items-center mb-10 border-b border-brand-border pb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-num text-xs transition-colors duration-300 ${
                          step >= s
                            ? 'bg-brand-primary text-brand-bg'
                            : 'bg-brand-surface border border-brand-border text-brand-secondary'
                        }`}
                      >
                        {step > s ? <FiCheck className="text-sm" /> : s}
                      </div>
                      <span className={`hidden sm:inline text-xs font-semibold uppercase tracking-wider ${
                        step === s ? 'text-brand-heading' : 'text-brand-muted'
                      }`}>
                        {s === 1 && 'Info'}
                        {s === 2 && 'Details'}
                        {s === 3 && 'Budget'}
                        {s === 4 && 'Links'}
                        {s === 5 && 'Review'}
                      </span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* STEP 1: Basic Info */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-brand-heading mb-4">Basic Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="inquiry-name" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            id="inquiry-name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="inquiry-email" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            id="inquiry-email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="inquiry-company" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Company Name</label>
                          <input
                            type="text"
                            name="company"
                            id="inquiry-company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Acme Corp"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="inquiry-phone" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            id="inquiry-phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 000-0000"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Project Details */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-brand-heading mb-4">Project Type & Details</h3>
                      <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-secondary mb-2">What are you looking to build? *</label>
                        <div className="flex flex-wrap gap-2">
                          {projectTypes.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => handleSelect('projectType', type)}
                              className={`px-4 py-2.5 rounded-[18px] text-xs font-semibold border transition ${
                                formData.projectType === type
                                  ? 'bg-brand-primary text-brand-bg border-brand-primary'
                                  : 'bg-brand-bg border-brand-border text-brand-text hover:bg-brand-surface'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="inquiry-description" className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Project Description *</label>
                        <textarea
                          name="description"
                          id="inquiry-description"
                          required
                          rows={4}
                          value={formData.description}
                          onChange={handleChange}
                          placeholder="Tell us about your business, the goals of this project, and any specific requirements you have..."
                          className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full resize-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Budget & Timeline */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-brand-heading mb-2">Project Budget & Timeline</h3>
                        <p className="text-brand-text text-xs leading-relaxed mb-6">Select the ranges that best align with your business goals.</p>
                      </div>

                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-secondary flex items-center gap-1.5">
                          <FiDollarSign /> Project Budget *
                        </label>
                        <div className="flex gap-2">
                          <select
                            name="currency"
                            value={formData.currency}
                            onChange={handleChange}
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-1/3"
                          >
                            {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                          <input
                            type="number"
                            name="budget"
                            required
                            min="0"
                            value={formData.budget}
                            onChange={handleChange}
                            placeholder="Enter amount"
                            className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-2/3"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-secondary flex items-center gap-1.5">
                          <FiClock /> Target Timeline *
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {timelines.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => handleSelect('timeline', t)}
                              className={`px-3 py-3 rounded-[18px] text-xs font-semibold border transition ${
                                formData.timeline === t
                                  ? 'bg-brand-primary text-brand-bg border-brand-primary'
                                  : 'bg-brand-bg border-brand-border text-brand-text hover:bg-brand-surface'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: References */}
                  {step === 4 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-brand-heading mb-4">Reference Links & Assets</h3>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-secondary">Reference Websites</label>
                        <textarea
                          name="references"
                          rows={4}
                          value={formData.references}
                          onChange={handleChange}
                          placeholder="List any websites or competitors you admire (e.g. style benchmarks, navigation flows, aesthetics)..."
                          className="px-4 py-3 rounded-[16px] bg-brand-bg border border-brand-border text-sm text-brand-heading focus:outline-none focus:border-brand-primary transition w-full resize-none"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5: Review */}
                  {step === 5 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <h3 className="text-lg font-bold text-brand-heading mb-4">Review Inquiry Details</h3>
                      <div className="rounded-xl border border-brand-border bg-brand-bg/50 p-6 space-y-4 text-sm leading-relaxed">
                        <div>
                          <div className="small-label text-brand-secondary text-[10px] mb-1">Contact Information</div>
                          <div className="font-bold text-brand-heading">{formData.name} ({formData.email})</div>
                          {formData.company && <div className="text-brand-text text-xs">Company: {formData.company}</div>}
                          {formData.phone && <div className="text-brand-text text-xs">Phone: {formData.phone}</div>}
                        </div>
                        <div>
                          <div className="small-label text-brand-secondary text-[10px] mb-1">Project Classification</div>
                          <div className="font-bold text-brand-heading">{formData.projectType}</div>
                          <div className="text-brand-text text-xs line-clamp-3 mt-1">{formData.description}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="small-label text-brand-secondary text-[10px] mb-1">Estimated Budget</div>
                            <div className="font-num font-bold text-brand-primary">{formData.budget}</div>
                          </div>
                          <div>
                            <div className="small-label text-brand-secondary text-[10px] mb-1">Target Timeline</div>
                            <div className="font-bold text-brand-heading">{formData.timeline}</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {errorMsg && (
                    <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-[12px] mt-6">
                      {errorMsg}
                    </div>
                  )}

                  {/* Step Buttons */}
                  <div className="flex justify-between items-center border-t border-brand-border/60 pt-6 mt-8">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={prevStep}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 px-5 py-3 rounded-[18px] border border-brand-border bg-brand-bg hover:bg-brand-surface text-brand-heading font-semibold text-sm transition disabled:opacity-50"
                      >
                        <FiArrowLeft /> Back
                      </button>
                    ) : (
                      <div></div>
                    )}

                    {step < 5 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="inline-flex items-center gap-1.5 px-6 py-3 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition shadow"
                      >
                        Continue <FiArrowRight />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 px-6 py-3 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Submitting...' : 'Submit Proposal'} <FiSend />
                      </button>
                    )}
                  </div>

                </form>
              </motion.div>
            ) : (
              // Success Screen representation
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand-card border border-brand-border rounded-[24px] p-8 sm:p-12 text-center shadow-lg flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-brand-primary text-brand-bg flex items-center justify-center text-2xl shadow">
                  <FiCheck />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-brand-heading">Proposal Inquiry Received</h3>
                  <p className="text-sm sm:text-base text-brand-text max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}! Your request has been compiled and routed successfully. We will analyze your specifications and get in touch within 24 hours.
                  </p>
                </div>
                <Link
                  to="/"
                  className="px-6 py-3 rounded-[18px] bg-brand-surface border border-brand-border hover:bg-brand-border text-brand-heading font-semibold text-sm transition mt-4"
                >
                  Return to Home
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </>
  );
}
