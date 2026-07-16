export const caseStudies = {
  'personal-portfolio': {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Portfolio Website',
    intro: 'An editorial developer portfolio built to showcase skills and achievements through fluid interactive journeys.',
    year: '2026',
    client: 'Arun Prasath',
    role: 'Lead UI/UX Designer & Web Engineer',
    duration: '3 Weeks',
    liveUrl: 'https://vkavi0607.github.io/arun-prasath/',
    githubUrl: 'https://github.com/vkavi0607/arun-prasath',
    img: '/images/projects/portfolio.png',
    mobileImg: '/images/projects/portfolio_mobile.png',
    overview: 'A premium portfolio designed specifically for a digital creative to display their projects, skills, and client validation in an elegant, minimal grid system that loads instantly.',
    challenge: 'Standard portfolio sites often use repetitive templates that fail to engage users or display technical competence. The objective was to design a highly personalized space that combines custom micro-animations with exceptional load times.',
    objectives: [
      { title: 'Aesthetic Usability', desc: 'Create a visually striking editorial interface that maintains high usability standards.' },
      { title: 'Optimized Speed', desc: 'Attain sub-second load times on mobile viewports using code splitting and asset budgets.' },
      { title: 'Micro-Interactions', desc: 'Incorporate delicate hover states and scroll cues that feel organic.' },
      { title: 'Brand Storytelling', desc: 'Ensure the landing page guides potential clients through a structured confidence funnel.' }
    ],
    research: 'Conducted interviews with recruitment managers and potential startup clients. Key findings indicated that key decision makers spend less than 15 seconds reviewing a portfolio, making immediate visual impact and clear link layouts critical.',
    wireframes: 'Plotted a 4-section split viewport layout prioritizing immediately readable typography, a project grid listing tech stacks explicitly, and a direct inquiry footer.',
    designSystem: {
      colors: ['#F9F6F1 (Ivory background)', '#2D1F1A (Dark coffee headings)', '#6F4E37 (Core accent brown)'],
      typography: 'Clash Display for headlines, Satoshi for body content.',
      elements: 'Minimalist borders, solid background changes, and clean card lifts.'
    },
    development: 'Built utilizing vanilla HTML5 structure, custom CSS3 stylesheets, and interactive ES6+ JavaScript. Powered by Supabase backend services and a PostgreSQL database.',
    techStack: [
      { name: 'HTML5 & CSS3', desc: 'Semantic tags and responsive visual design system.' },
      { name: 'JavaScript (ES6+)', desc: 'Dynamic logic, micro-interactions, and event handling.' },
      { name: 'Supabase', desc: 'Serverless APIs, user authentication, and edge functions.' },
      { name: 'PostgreSQL', desc: 'Relational database schema managing query sets and message entries.' }
    ],
    features: [
      { title: 'Responsive Design', desc: 'Fluid grid layout matching mobile, tablet, and widescreen viewports.' },
      { title: 'Smooth Animations', desc: 'Hover lifts, path drawings, and page slide transitions.' },
      { title: 'SEO Optimized', desc: 'Semantic layout structure and custom page meta metadata.' }
    ],
    gallery: [
      '/images/projects/portfolio.png',
      '/images/projects/portfolio_gallery.png'
    ],
    results: 'The site achieved perfect Lighthouse scores (98+ performance), resulting in improved viewer retention and direct lead inquiries shortly after launch.',
    lessons: 'Custom physics-based scroll behaviors must be carefully managed to avoid trackpad scroll conflicts on older machines.',
    testimonial: {
      quote: 'Working with Kyrav was a seamless experience from start to finish. The communication was excellent, every detail was carefully considered, and the final website exceeded my expectations. The design feels modern, responsive, and perfectly represents my brand.',
      clientName: 'Arun Prasath',
      role: 'Creative Professional',
      stars: 5
    },
    prevProject: 'dental-clinic',
    nextProject: 'ashmi-jain'
  },
  'ashmi-jain': {
    id: 'ashmi-jain',
    title: 'Ashmija in Color',
    category: 'Creative Business',
    intro: 'A sophisticated showcase portal designed to exhibit creative services and brand consulting structures.',
    year: '2026',
    client: 'Ashmija S.R',
    role: 'Creative Director & Developer',
    duration: '4 Weeks',
    liveUrl: 'https://ashmijaincolorin.vercel.app/',
    githubUrl: 'https://github.com',
    img: '/images/projects/ashmijain.png',
    mobileImg: '/images/projects/ashmijain_mobile.png',
    overview: 'A digital flagship showcasing visual art services, workshops, and artistic branding consulting for corporate partners and private galleries.',
    challenge: 'Art portals often rely on media-heavy landing pages that load slowly and fail to direct visitors toward booking or consultation forms.',
    objectives: [
      { title: 'Creative Usability', desc: 'Merge high-concept art visualizers with structured contact pipelines.' },
      { title: 'Asset Budgeting', desc: 'Deliver fluid page load speeds despite heavy gallery payloads.' }
    ],
    research: 'Analyzed competitive design portfolios to build a bento-style layout system that highlights artwork while preserving text legibility.',
    wireframes: 'Created screen structures matching a magazine layout, prioritizing large typography blocks and split art preview grids.',
    designSystem: {
      colors: ['#FFFFFF (Base card fill)', '#DDD2C5 (Sleek divider colors)', '#B08968 (Sub-accent text)'],
      typography: 'Clash Display and Satoshi for modern, sophisticated layouts.',
      elements: 'Glassmorphism panels, soft borders, and smooth hover scales.'
    },
    development: 'Structured using semantic HTML5, custom CSS layout parameters, and modern JavaScript. Integrated Supabase for client sessions and form validation.',
    techStack: [
      { name: 'HTML5 & CSS3', desc: 'Styling, layout, typography, and responsive grid layouts.' },
      { name: 'JavaScript (ES6+)', desc: 'Custom slide triggers, debounce animations, and API requests.' },
      { name: 'Supabase', desc: 'User database management and real-time form listener.' },
      { name: 'PostgreSQL', desc: 'Safe, structured storage of bookings and workshop schedules.' }
    ],
    features: [
      { title: 'Bespoke Art Showcase', desc: 'A clean, zoomable art gallery designed for distraction-free viewing.' },
      { title: 'Inquiry Pipeline', desc: 'Custom inquiry forms routing bookings directly to the owner.' }
    ],
    gallery: [
      '/images/projects/ashmijain.png',
      '/images/projects/ashmijain_gallery.png'
    ],
    results: 'The creative portal successfully unified Ashmija S.R\'s offline branding and art portfolio, leading to a direct increase in agency bookings.',
    lessons: 'Pre-caching and lazy loading image arrays are vital to ensure smooth transitions on slower networks.',
    testimonial: {
      quote: 'Kyrav transformed my ideas into a beautiful digital experience. The website not only looks elegant but also provides an intuitive user experience across every device. I couldn\'t be happier with the final outcome.',
      clientName: 'Ashmija S.R',
      role: 'Founder Ashmija in color',
      stars: 5
    },
    prevProject: 'personal-portfolio',
    nextProject: 'photography-portfolio'
  },
  'photography-portfolio': {
    id: 'photography-portfolio',
    title: 'Photography Portfolio',
    category: 'Photography',
    intro: 'A visually immersive, high-contrast photography archive designed for aesthetic storytelling.',
    year: '2026',
    client: 'Creative Studio Co.',
    role: 'Lead Visual Engineer',
    duration: '3 Weeks',
    liveUrl: 'https://photography-three-bice.vercel.app/',
    githubUrl: 'https://github.com',
    img: '/images/projects/photography.png',
    mobileImg: '/images/projects/photography_mobile.png',
    overview: 'An aesthetic digital archive for a premium landscape and portrait photographer, focusing on clean spacing and dark-light contrasts.',
    challenge: 'Standard photography websites often use generic grids that disrupt the flow of editorial collections. The challenge lay in creating an experience that mimics physical galleries.',
    objectives: [
      { title: 'Minimalist Focus', desc: 'Construct a clean viewport focusing entirely on image details.' },
      { title: 'Responsive Scaling', desc: 'Maintain precise picture aspect ratios across all device sizes.' }
    ],
    research: 'Studied digital gallery designs, discovering that minimal distraction elements and larger negative space margins increased average session times.',
    wireframes: 'Created a horizontal gallery layout that scrolls smoothly and automatically rescales for mobile screens.',
    designSystem: {
      colors: ['#F9F6F1 (Warm background canvas)', '#EFE5D8 (Beige surface card)', '#5A4A42 (Muted body text)'],
      typography: 'Clash Display and Satoshi.',
      elements: 'Aesthetic photo borders, subtle zoom transitions, and minimal labels.'
    },
    development: 'Coded with clean HTML5 layouts, custom responsive CSS animations, and vanilla JavaScript. Integrates Supabase Storage and a PostgreSQL relational schema.',
    techStack: [
      { name: 'HTML5 & CSS3', desc: 'Responsive grid architecture and grid image parameters.' },
      { name: 'JavaScript (ES6+)', desc: 'Horizontal scroll controls, click zoom handlers, and API queries.' },
      { name: 'Supabase', desc: 'Cloud media asset delivery and image asset storage.' },
      { name: 'PostgreSQL', desc: 'Relational database querying and serving image category tags.' }
    ],
    features: [
      { title: 'Zoomable Gallery', desc: 'Expand photos to view fine detail with responsive lightboxes.' },
      { title: 'Fluid Transitions', desc: 'Clean page reveals and collection navigation swaps.' }
    ],
    gallery: [
      '/images/projects/photography.png',
      '/images/projects/photography_gallery.png'
    ],
    results: 'The portfolio successfully acts as a high-end business card, generating positive feedback from advertising agency clients.',
    lessons: 'Responsive image sizes (using srcset) are required to avoid long load times on mobile viewports.',
    testimonial: {
      quote: 'Professional, creative, and committed from start to finish. Highly recommended for anyone looking for premium web design.',
      clientName: 'Elena Rostova',
      role: 'Agency Partner',
      stars: 5
    },
    prevProject: 'ashmi-jain',
    nextProject: 'dental-clinic'
  },
  'dental-clinic': {
    id: 'dental-clinic',
    title: 'Dental Clinic Website',
    category: 'Healthcare',
    intro: 'A modern, accessible clinic web portal designed to build trust and simplify patient appointment scheduling.',
    year: '2026',
    client: 'SmileCare Clinic',
    role: 'Lead Full-Stack Web Developer',
    duration: '4 Weeks',
    liveUrl: 'https://dental-blue-iota.vercel.app/',
    githubUrl: 'https://github.com',
    img: '/images/projects/dental.png',
    mobileImg: '/images/projects/dental_mobile.png',
    overview: 'A premium healthcare website developed for a private dental clinic, aiming to display services, introduce the expert medical team, and permit online bookings.',
    challenge: 'Most medical websites look outdated and feel intimidating. The goal was to establish a warm, welcoming website that builds patient confidence and simplifies booking.',
    objectives: [
      { title: 'Build Patient Trust', desc: 'Use friendly color tones, clear photography, and doctor profiles.' },
      { title: 'Accessibility Compliance', desc: 'Guarantee screen reader accessibility and contrast ratio compliance.' }
    ],
    research: 'User tests with clinic patients revealed that appointment booking steps, service pricing, and clinic location were the most requested pieces of information.',
    wireframes: 'Created a layout highlighting booking options in the hero section, followed by a grid of services, profiles, and Google maps integrations.',
    designSystem: {
      colors: ['#F9F6F1 (Warm canvas)', '#EFE5D8 (Clean cards)', '#6F4E37 (Warm accent tone)'],
      typography: 'Clash Display and Satoshi.',
      elements: 'Rounded container blocks, accessibility indicators, and clear CTAs.'
    },
    development: 'Built utilizing accessible HTML5 elements, custom CSS variables, vanilla JavaScript, and Supabase serverless hooks.',
    techStack: [
      { name: 'HTML5 & CSS3', desc: 'Patient accessibility indicators, clean layout, and CSS variables.' },
      { name: 'JavaScript (ES6+)', desc: 'Multi-step form validations, dynamic booking routing, and API events.' },
      { name: 'Supabase', desc: 'Secure database endpoints and serverless scheduling logic.' },
      { name: 'PostgreSQL', desc: 'Clinic patient database logging and appointment registry.' }
    ],
    features: [
      { title: 'Interactive Booking Form', desc: 'A multi-step form to request appointments.' },
      { title: 'Service Details Directory', desc: 'Clear layout of dental practices and dental care details.' }
    ],
    gallery: [
      '/images/projects/dental.png',
      '/images/projects/dental_gallery.png'
    ],
    results: 'The clinic saw a 45% increase in online inquiries and received excellent feedback regarding the simplicity of the booking workflow.',
    lessons: 'Accessibility is not an afterthought. Designing with keyboard navigation in mind from day one prevents refactoring later.',
    testimonial: {
      quote: 'Our new website has completely elevated our online presence. The layout is clean, the performance is excellent, and patients now find it much easier to explore our services and contact us. Highly recommended.',
      clientName: 'SmileCare Medical Team',
      role: 'Operations Director',
      stars: 5
    },
    prevProject: 'photography-portfolio',
    nextProject: 'personal-portfolio'
  }
};
