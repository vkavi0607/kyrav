import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub, FiArrowDown, FiArrowRight, FiArrowLeft, FiStar, FiLayers, FiCheckCircle, FiBookOpen } from 'react-icons/fi';
import { caseStudies } from '../data/caseStudies';
import SchemaMarkup from '../components/common/SchemaMarkup';

// Premium Browser Frame Component
const BrowserFrame = ({ src, alt }) => (
  <div className="w-full rounded-[24px] overflow-hidden border border-brand-border bg-brand-surface shadow-xl transition-all duration-300">
    {/* Browser Header */}
    <div className="flex items-center gap-2 px-6 py-4 bg-brand-surface border-b border-brand-border">
      <div className="flex gap-1.5">
        <span className="w-3 h-3 rounded-full bg-red-400/80"></span>
        <span className="w-3 h-3 rounded-full bg-yellow-400/80"></span>
        <span className="w-3 h-3 rounded-full bg-green-400/80"></span>
      </div>
      <div className="mx-auto bg-brand-bg border border-brand-border/60 rounded-md text-[10px] text-brand-secondary px-6 py-1 select-none w-1/2 text-center truncate">
        https://kyrav.dev/project-preview
      </div>
    </div>
    {/* Page Content */}
    <div className="relative aspect-[16/10] overflow-hidden">
      <img src={src} alt={alt} width="800" height="500" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700 ease-out" />
    </div>
  </div>
);

// Premium Mobile Device Frame Component
const MobileFrame = ({ src, alt }) => (
  <div className="relative mx-auto w-[240px] sm:w-[260px] aspect-[9/19.5] bg-zinc-900 rounded-[40px] p-3 shadow-2xl border-4 border-zinc-800 ring-1 ring-zinc-700 overflow-hidden">
    {/* Speaker / Notch */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-900 rounded-b-2xl z-20 flex justify-center items-center">
      <div className="w-12 h-1 bg-zinc-800 rounded-full mb-1"></div>
    </div>
    {/* Inner Screen */}
    <div className="w-full h-full rounded-[30px] overflow-hidden relative bg-brand-bg border border-zinc-800">
      <img src={src} alt={alt} width="300" height="650" className="w-full h-full object-cover" />
    </div>
  </div>
);

// Premium Tablet Device Frame Component
const TabletFrame = ({ src, alt }) => (
  <div className="relative mx-auto w-full max-w-[450px] aspect-[4/3] bg-zinc-900 rounded-[24px] p-4 shadow-2xl border-[6px] border-zinc-800 ring-1 ring-zinc-700 overflow-hidden">
    {/* Inner Screen */}
    <div className="w-full h-full rounded-[12px] overflow-hidden relative bg-brand-bg border border-zinc-800">
      <img src={src} alt={alt} width="600" height="450" className="w-full h-full object-cover" />
    </div>
  </div>
);

export default function CaseStudy() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Retrieve case study data
  const data = caseStudies[id];

  // If case study doesn't exist, redirect to 404
  if (!data) {
    React.useEffect(() => {
      navigate('/404', { replace: true });
    }, [navigate]);
    return null;
  }

  // Animation presets
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": data.title,
    "description": data.overview,
    "creator": {
      "@type": "Organization",
      "name": "KYRAV",
      "url": "https://kyrav.com"
    },
    "genre": data.category,
    "dateCreated": data.year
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
        "name": "Work",
        "item": "https://kyrav.com/work"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": data.title,
        "item": `https://kyrav.com/work/${id}`
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{`${data.title} Case Study | KYRAV`}</title>
        <meta name="description" content={data.overview} />
        <link rel="canonical" href={`https://kyrav.com/work/${id}`} />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://kyrav.com/work/${id}`} />
        <meta property="og:title" content={`${data.title} Case Study | KYRAV`} />
        <meta property="og:description" content={data.overview} />
        <meta property="og:image" content={`https://kyrav.com${data.img}`} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${data.title} Case Study | KYRAV`} />
        <meta name="twitter:description" content={data.overview} />
        <meta name="twitter:image" content={`https://kyrav.com${data.img}`} />
      </Helmet>

      <SchemaMarkup schema={projectSchema} />
      <SchemaMarkup schema={breadcrumbSchema} />

      <div className="bg-brand-bg text-brand-text min-h-screen pt-20 overflow-x-hidden font-sans">
        
        {/* SECTION 1: HERO */}
        <section className="relative min-h-[90vh] py-16 px-4 md:px-8 flex flex-col justify-center border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Column (Meta Info) */}
            <motion.div
              className="lg:col-span-6 flex flex-col items-start"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeInUp} className="small-label text-brand-primary mb-4">
                {data.category}
              </motion.span>
              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-brand-heading leading-[1.05] tracking-tight mb-6"
              >
                {data.title}
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="text-base sm:text-lg md:text-xl text-brand-text leading-relaxed mb-8 max-w-xl"
              >
                {data.intro}
              </motion.p>

              {/* Project Meta Metrics */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-brand-border/40 py-6 mb-8 w-full"
              >
                <div>
                  <div className="small-label text-brand-secondary text-xs mb-1">Year</div>
                  <div className="font-num text-sm text-brand-heading">{data.year}</div>
                </div>
                <div>
                  <div className="small-label text-brand-secondary text-xs mb-1">Client</div>
                  <div className="font-bold text-sm text-brand-heading">{data.client}</div>
                </div>
                <div>
                  <div className="small-label text-brand-secondary text-xs mb-1">Role</div>
                  <div className="font-bold text-sm text-brand-heading">{data.role}</div>
                </div>
                <div>
                  <div className="small-label text-brand-secondary text-xs mb-1">Duration</div>
                  <div className="font-num text-sm text-brand-heading">{data.duration}</div>
                </div>
              </motion.div>

              {/* Actions */}
              <motion.div variants={fadeInUp} className="flex gap-4 w-full sm:w-auto">
                <a
                  href={data.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition transform hover:-translate-y-0.5 shadow"
                >
                  Live Website <FiExternalLink />
                </a>
                <a
                  href={data.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-[18px] bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition transform hover:-translate-y-0.5"
                >
                  GitHub <FiGithub />
                </a>
              </motion.div>
            </motion.div>

            {/* Hero Right Column (Laptop Mockup) */}
            <motion.div
              className="lg:col-span-6 flex justify-center w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <BrowserFrame src={data.img} alt={data.title} />
            </motion.div>

          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce text-brand-secondary text-xs font-semibold tracking-wider uppercase">
            <span>Scroll</span>
            <FiArrowDown />
          </div>
        </section>


        {/* SECTION 2: PROJECT OVERVIEW (Beige Banner Panel) */}
        <section className="py-24 px-4 md:px-8 bg-brand-surface border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="small-label text-brand-primary mb-4 block">01 / OVERVIEW</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Project Overview
              </h2>
            </div>
            <div className="lg:col-span-8 text-brand-text text-sm sm:text-base md:text-lg leading-relaxed space-y-6">
              <p className="font-bold text-brand-heading text-lg sm:text-xl">
                Introducing the context, business model, and project goals for {data.client}.
              </p>
              <p>{data.overview}</p>
            </div>
          </div>
        </section>


        {/* SECTION 3: THE CHALLENGE (Split Screen Magazine) */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="small-label text-brand-primary mb-4 block">02 / CHALLENGE</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6">
                Understanding the Obstacles
              </h2>
              <p className="text-brand-text leading-relaxed mb-6">
                Analyzing core pain points and translating client problems into strategic frontend design objectives.
              </p>
            </div>
            <div className="lg:col-span-7 bg-brand-card rounded-[24px] p-8 md:p-12 border border-brand-border shadow-sm leading-relaxed text-brand-text space-y-6">
              <h3 className="text-2xl font-bold text-brand-heading mb-4">Why Was This Website Needed?</h3>
              <p>{data.challenge}</p>
            </div>
          </div>
        </section>


        {/* SECTION 4: OBJECTIVES (Cards Grid) */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-xl mb-12">
              <span className="small-label text-brand-primary mb-4 block">03 / OBJECTIVES</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Key Strategic Goals
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(data.objectives || []).map((obj, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-brand-surface border border-brand-border hover:shadow transition-shadow">
                  <div className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center mb-6">
                    <FiCheckCircle className="text-brand-primary text-lg" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-heading mb-2">{obj.title}</h3>
                  <p className="text-xs sm:text-sm text-brand-text leading-relaxed">{obj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* SECTION 5: RESEARCH (Bento Layout) */}
        <section className="py-24 px-4 md:px-8 bg-brand-surface/25 border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="small-label text-brand-primary mb-4 block">04 / RESEARCH</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Target Audience & Competitor Analysis
              </h2>
            </div>
            <div className="lg:col-span-8 bg-brand-card border border-brand-border p-8 md:p-12 rounded-[24px] shadow-sm space-y-6">
              <p className="text-brand-text text-sm sm:text-base leading-relaxed">{data.research}</p>
              
              {/* Concept flow mockup diagram */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-border/40 text-center">
                <div className="p-4 rounded-xl bg-brand-bg border border-brand-border">
                  <div className="font-num text-lg font-black text-brand-primary mb-1">01</div>
                  <div className="text-xs font-bold text-brand-heading uppercase tracking-wide">User Intent</div>
                </div>
                <div className="p-4 rounded-xl bg-brand-bg border border-brand-border">
                  <div className="font-num text-lg font-black text-brand-primary mb-1">02</div>
                  <div className="text-xs font-bold text-brand-heading uppercase tracking-wide">Interaction</div>
                </div>
                <div className="p-4 rounded-xl bg-brand-bg border border-brand-border">
                  <div className="font-num text-lg font-black text-brand-primary mb-1">03</div>
                  <div className="text-xs font-bold text-brand-heading uppercase tracking-wide">Conversion</div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* SECTION 6: WIREFRAMING */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Wireframe Left (Description) */}
            <div className="lg:col-span-5 flex flex-col">
              <span className="small-label text-brand-primary mb-4 block">05 / WIREFRAMES</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6">
                Layout Architecture & Mapping
              </h2>
              <p className="text-brand-text text-sm sm:text-base leading-relaxed mb-6">
                {data.wireframes}
              </p>
            </div>

            {/* Wireframe Right (Mock wireframe blocks) */}
            <div className="lg:col-span-7 bg-brand-surface border border-brand-border rounded-[24px] p-8 grid grid-cols-12 gap-4">
              <div className="col-span-12 h-10 bg-brand-card rounded border border-brand-border/60 flex items-center px-4 justify-between">
                <div className="w-16 h-3 bg-brand-surface rounded"></div>
                <div className="w-32 h-3 bg-brand-surface rounded"></div>
              </div>
              <div className="col-span-8 h-40 bg-brand-card rounded border border-brand-border/60 p-4 flex flex-col gap-3">
                <div className="w-full h-4 bg-brand-surface rounded"></div>
                <div className="w-3/4 h-4 bg-brand-surface rounded"></div>
                <div className="w-1/2 h-8 bg-brand-primary/20 rounded mt-auto"></div>
              </div>
              <div className="col-span-4 h-40 bg-brand-card rounded border border-brand-border/60 p-4 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-brand-surface"></div>
              </div>
            </div>

          </div>
        </section>


        {/* SECTION 7: VISUAL DESIGN (Typography & Color Grid) */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-xl mb-12">
              <span className="small-label text-brand-primary mb-4 block">06 / VISUAL DESIGN</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Design System & Identity
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Color Swatches Panel */}
              <div className="lg:col-span-5 bg-brand-card border border-brand-border rounded-[24px] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-heading mb-6">Harmonious Color Swatches</h3>
                  <div className="flex flex-col gap-4">
                    {data.designSystem.colors.map((color, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div
                          className="w-10 h-10 rounded-full border border-brand-border/80"
                          style={{ backgroundColor: color.split(' ')[0] }}
                        />
                        <span className="text-sm font-semibold text-brand-text">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Typography & Grid Panel */}
              <div className="lg:col-span-7 bg-brand-surface border border-brand-border rounded-[24px] p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-heading mb-6">Typefaces & Spatial Rhythm</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-brand-primary font-bold mb-2">Heading Typeface</div>
                      <div className="text-3xl sm:text-4xl font-black text-brand-heading font-sora">Clash Display</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-brand-primary font-bold mb-2">Body Typeface</div>
                      <div className="text-lg font-medium text-brand-text">Satoshi Regular & Medium</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* SECTION 8: DEVELOPMENT */}
        <section className="py-24 px-4 md:px-8 bg-brand-surface/20 border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="small-label text-brand-primary mb-4 block">07 / DEVELOPMENT</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Coding Approach & Clean Architecture
              </h2>
            </div>
            <div className="lg:col-span-8 bg-brand-card border border-brand-border p-8 md:p-12 rounded-[24px] shadow-sm space-y-6">
              <p className="text-brand-text text-sm sm:text-base leading-relaxed">{data.development}</p>
              <p className="text-brand-text text-sm sm:text-base leading-relaxed">
                Code modularity, lazy loading components, and strict semantic element usages ensure performance standards are met across all devices.
              </p>
            </div>
          </div>
        </section>


        {/* SECTION 9: TECHNOLOGY STACK */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-xl mb-12">
              <span className="small-label text-brand-primary mb-4 block">08 / TECH STACK</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Chosen Technologies
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.techStack.map((tech, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-brand-card border border-brand-border/80">
                  <div className="small-label text-brand-secondary text-xs mb-3">Module 0{i + 1}</div>
                  <h3 className="text-lg font-bold text-brand-heading mb-2">{tech.name}</h3>
                  <p className="text-xs sm:text-sm text-brand-text leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* SECTION 10: KEY FEATURES */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-xl mb-12">
              <span className="small-label text-brand-primary mb-4 block">09 / KEY FEATURES</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Bespoke Feature Highlights
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.features.map((feat, i) => (
                <div key={i} className="p-8 rounded-[24px] bg-brand-surface border border-brand-border/90 flex flex-col justify-between min-h-[200px]">
                  <div className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border/60 flex items-center justify-center mb-6">
                    <FiLayers className="text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-heading mb-2">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-brand-text leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11: RESULTS */}
        <section className="py-24 px-4 md:px-8 bg-brand-surface border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="small-label text-brand-primary mb-4 block">10 / OUTCOMES</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight">
                Project Results
              </h2>
            </div>
            <div className="lg:col-span-8 bg-brand-card border border-brand-border p-8 md:p-12 rounded-[24px] shadow-sm space-y-6">
              <h3 className="text-2xl font-bold text-brand-heading">Qualitative Value Delivered</h3>
              <p className="text-brand-text leading-relaxed text-sm sm:text-base">{data.results}</p>
            </div>
          </div>
        </section>


        {/* SECTION 12: LESSONS LEARNED */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="small-label text-brand-primary mb-4 block">11 / LEARNINGS</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6">
                Technical Lessons & Future Roadmap
              </h2>
              <p className="text-brand-text text-sm sm:text-base leading-relaxed">
                Refining processes and adapting to technological variables during development.
              </p>
            </div>
            <div className="lg:col-span-7 bg-brand-surface rounded-[24px] p-8 border border-brand-border/80 shadow-sm leading-relaxed text-brand-text space-y-6">
              <p>{data.lessons}</p>
            </div>
          </div>
        </section>


        {/* SECTION 13: CLIENT TESTIMONIAL */}
        <section className="py-24 px-4 md:px-8 bg-brand-bg border-b border-brand-border/40">
          <div className="max-w-4xl mx-auto text-center">
            <span className="small-label text-brand-primary mb-6 block">12 / CLIENT TESTIMONIAL</span>
            
            {/* 5-Star indicator */}
            <div className="flex items-center justify-center gap-1 mb-8">
              {[...Array(data.testimonial.stars)].map((_, i) => (
                <FiStar key={i} className="text-brand-accent fill-brand-accent text-lg" />
              ))}
            </div>

            <blockquote className="text-xl sm:text-2xl md:text-3xl text-brand-heading leading-relaxed italic mb-8">
              "{data.testimonial.quote}"
            </blockquote>

            <div className="flex flex-col items-center gap-2">
              <div className="font-extrabold text-base sm:text-lg text-brand-heading">{data.testimonial.clientName}</div>
              <div className="small-label text-xs text-brand-secondary">{data.testimonial.role}</div>
            </div>
          </div>
        </section>

        {/* SECTION 14: NEXT PROJECT NAVIGATION */}
        <section className="py-20 px-4 md:px-8 bg-brand-surface border-b border-brand-border/40">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-8">
            <Link
              to={`/work/${data.prevProject}`}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-brand-surface hover:bg-brand-border border border-brand-border text-brand-heading font-semibold text-sm transition"
            >
              <FiArrowLeft /> Previous Project
            </Link>
            <Link
              to={`/work/${data.nextProject}`}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition shadow"
            >
              Next Project <FiArrowRight />
            </Link>
          </div>
        </section>


        {/* SECTION 15: FINAL CTA */}
        <section className="relative py-24 px-4 md:px-8 bg-brand-bg flex items-center justify-center">
          <div className="max-w-5xl w-full">
            <div className="relative bg-brand-surface border border-brand-border/90 rounded-[32px] p-8 md:p-16 text-center shadow-xl">
              <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                <span className="small-label text-brand-primary mb-6">
                  HAVE A PROJECT IN MIND?
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-heading leading-tight tracking-tight mb-6">
                  Let's build a website that reflects your vision.
                </h2>
                <p className="text-brand-text text-sm sm:text-base leading-relaxed mb-10">
                  Whether you're starting from scratch or looking to refresh an existing website, Kyrav is here to help you bring your ideas to life with thoughtful design and modern development.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
                  <Link
                    to="/inquiry"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-[18px] bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition shadow"
                  >
                    Start a Project
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-[18px] bg-white hover:bg-brand-bg text-brand-heading border border-brand-border font-semibold text-sm transition"
                  >
                    Contact Me
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
