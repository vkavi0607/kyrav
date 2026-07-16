import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Work', path: '/work' },
    { name: 'Tech Stack', path: '/tech-stack' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/vkavi0607', icon: <FiGithub /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kaviyarasu-v-3853473a2', icon: <FiLinkedin /> },
    { name: 'Email', url: 'mailto:kyravwebstudio@gmail.com', icon: <FiMail /> },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-surface border-t border-brand-border mt-auto pt-24 pb-12 px-4 md:px-8 relative overflow-hidden">
      {/* Dynamic Grid Overlay Shader */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay bg-repeat bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4=')]" />

      <div className="max-w-7xl mx-auto flex flex-col relative z-10">
        
        {/* Large Typographic Closing Statement */}
        <div className="border-b border-brand-border/60 pb-20 mb-16 flex flex-col xl:flex-row justify-between items-start xl:items-end gap-10">
          <h2 className="text-4xl sm:text-6xl lg:text-8xl font-extrabold text-brand-heading leading-[1.05] tracking-tight max-w-4xl">
            Let's Build Something Exceptional.
          </h2>
          <Link
            to="/inquiry"
            className="inline-flex items-center gap-2 px-8 py-5 rounded-xl bg-brand-primary hover:bg-brand-secondary text-brand-bg text-base font-bold transition transform hover:-translate-y-1 shadow-md hover:shadow-lg flex-shrink-0"
          >
            Start Your Project <FiArrowUpRight className="text-lg" />
          </Link>
        </div>

        {/* Links Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Summary Column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3 text-3xl font-black tracking-widest text-brand-heading">
              <img src="/logo.png" alt="Kyrav Logo" width="40" height="40" className="h-10 w-10 object-contain" />
              <span>KYRAV</span>
            </Link>
            <p className="text-brand-text text-sm sm:text-base leading-relaxed max-w-sm">
              Crafting premium digital experiences that balance visual storytelling with cutting-edge engineering.
            </p>
            <div className="flex items-center gap-4 mt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-brand-bg transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="small-label text-brand-secondary">Navigation</span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-semibold text-brand-text hover:text-brand-heading transition-colors hover:translate-x-1 duration-200 inline-block transform"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Availability Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="small-label text-brand-secondary">Inquiries</span>
            <div className="flex flex-col gap-2 text-sm text-brand-text font-semibold">
              <a href="mailto:kyravwebstudio@gmail.com" className="hover:text-brand-heading transition-colors text-base font-bold text-brand-heading">
                kyravwebstudio@gmail.com
              </a>
              <a href="tel:8883094601" className="hover:text-brand-heading transition-colors text-sm text-brand-text">
                +91 88830 94601
              </a>
              <span className="text-brand-text/80">Available Worldwide</span>
              <span className="text-brand-accent font-bold mt-2">● Open for Select Projects</span>
            </div>
          </div>
        </div>

        {/* Copyright & Back to Top Bottom Bar */}
        <div className="border-t border-brand-border/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-xs text-brand-text/80 text-center md:text-left">
              &copy; {new Date().getFullYear()} Kyrav. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs">
              <Link to="/privacy" className="text-brand-text/80 hover:text-brand-heading transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-brand-text/80 hover:text-brand-heading transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
          
          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-semibold text-brand-secondary hover:text-brand-heading transition-colors focus:outline-none group"
            aria-label="Scroll Back To Top"
          >
            <span>Back To Top</span>
            <span className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center bg-brand-bg group-hover:bg-brand-primary group-hover:text-brand-bg transition-all duration-300">
              <FiArrowUp className="text-sm" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
