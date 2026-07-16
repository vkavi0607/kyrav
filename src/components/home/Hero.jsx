import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiLayers, FiZap, FiCode, FiSearch, FiMousePointer, FiCpu } from 'react-icons/fi';

export default function Hero() {
  const canvasRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  // Handle 3D card tilt based on mouse position inside the right container
  const handleContainerMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    setMouseCoords({ x: clientX, y: clientY });

    const x = clientX / rect.width - 0.5; // -0.5 to 0.5
    const y = clientY / rect.height - 0.5; // -0.5 to 0.5
    setTilt({ x: x * 25, y: -y * 25 });
  };

  const handleContainerMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Interactive Particle Constellation Grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    let mouse = { x: null, y: null, radius: 130 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let handleResize;

    // Volumetric 3D "K" lettermark particles (directly related to KYRAV)
    const particles = [];
    const colors = ['#FF6FAE', '#FF8FC7', '#FFFFFF', '#F2D18B'];

    const add3DSegment = (x1, y1, z1, x2, y2, z2, count) => {
      for (let i = 0; i <= count; i++) {
        const t = i / count;
        const x = x1 * (1 - t) + x2 * t;
        const y = y1 * (1 - t) + y2 * t;
        const z = z1 * (1 - t) + z2 * t;
        const scatter = 3.5;

        particles.push({
          x3d: x + (Math.random() - 0.5) * scatter,
          y3d: y + (Math.random() - 0.5) * scatter,
          z3d: z + (Math.random() - 0.5) * scatter,
          size: Math.random() * 1.8 + 1,
          color: colors[particles.length % colors.length],
          twinkleSpeed: 0.03 + Math.random() * 0.04,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    // Construct front & back layers of letter "K"
    // Front face
    add3DSegment(-50, -100, 15, -50, 100, 15, 45); // Stem
    add3DSegment(-50, 0, 15, 50, -100, 15, 35);   // Upper diagonal
    add3DSegment(-50, 0, 15, 50, 100, 15, 35);    // Lower diagonal

    // Back face
    add3DSegment(-50, -100, -15, -50, 100, -15, 45);
    add3DSegment(-50, 0, -15, 50, -100, -15, 35);
    add3DSegment(-50, 0, -15, 50, 100, -15, 35);

    // Connecting struts
    add3DSegment(-50, -100, 15, -50, -100, -15, 6);
    add3DSegment(-50, 100, 15, -50, 100, -15, 6);
    add3DSegment(-50, 0, 15, -50, 0, -15, 6);
    add3DSegment(50, -100, 15, 50, -100, -15, 6);
    add3DSegment(50, 100, 15, 50, 100, -15, 6);

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Grid matrix background overlay
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.012)';
      ctx.lineWidth = 1;
      const step = 45;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      time += 0.015;
      const angleY = time * 0.45;
      const angleX = Math.sin(time * 0.15) * 0.25;

      const projectedPoints = [];

      // Rotate and Project 3D points
      particles.forEach(p => {
        // Y rotation
        let xRot = p.x3d * Math.cos(angleY) - p.z3d * Math.sin(angleY);
        let zRot = p.x3d * Math.sin(angleY) + p.z3d * Math.cos(angleY);
        // X rotation
        let yRot = p.y3d * Math.cos(angleX) - zRot * Math.sin(angleX);
        let zRot2 = p.y3d * Math.sin(angleX) + zRot * Math.cos(angleX);

        const centerX = width / 2;
        const centerY = height / 2;
        const perspective = 300;

        let scale = perspective / (perspective + zRot2);
        let screenX = centerX + xRot * scale;
        let screenY = centerY + yRot * scale;

        // Mouse hover warp
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - screenX;
          const dy = mouse.y - screenY;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const force = (130 - dist) / 130;
            // Push slightly
            xRot += (dx / dist) * force * 15;
            yRot += (dy / dist) * force * 15;
            scale = perspective / (perspective + zRot2);
            screenX = centerX + xRot * scale;
            screenY = centerY + yRot * scale;
          }
        }

        p.twinklePhase += p.twinkleSpeed;
        const opacity = 0.35 + Math.abs(Math.sin(p.twinklePhase)) * 0.65;

        projectedPoints.push({
          x: screenX,
          y: screenY,
          scale,
          color: p.color,
          size: Math.max(0.8, p.size * scale),
          opacity
        });
      });

      // Connect close projected points in 2D to form wireframe constellation K logo
      ctx.lineWidth = 0.5;
      for (let i = 0; i < projectedPoints.length; i++) {
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p1 = projectedPoints[i];
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 40) {
            const opacity = (1 - (dist / 40)) * 0.14 * ((p1.opacity + p2.opacity) / 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Render particle points
      projectedPoints.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  const itemFadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 md:px-8 overflow-hidden bg-brand-bg flex items-center">
      {/* Live Ambient Lighting Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[350px] sm:w-[450px] aspect-square rounded-full bg-brand-accent/10 filter blur-[80px] sm:blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -60, 50, 0],
            y: [0, 60, -45, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[400px] aspect-square rounded-full bg-brand-primary/5 filter blur-[90px] sm:blur-[140px]"
        />

        {/* Floating Animated Logo 1 */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            y: { duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
            rotate: { duration: 60, repeat: Infinity, ease: "linear" }
          }}
          className="absolute right-10 top-1/4 w-64 h-64 opacity-[0.02] dark:opacity-[0.03] select-none pointer-events-none"
        >
          <img src="/logo.png" alt="Kyrav Logo Watermark 1" className="w-full h-full object-contain filter grayscale" />
        </motion.div>

        {/* Floating Animated Logo 2 */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [360, 0],
          }}
          transition={{
            y: { duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
            rotate: { duration: 80, repeat: Infinity, ease: "linear" }
          }}
          className="absolute left-10 bottom-1/4 w-48 h-48 opacity-[0.015] dark:opacity-[0.025] select-none pointer-events-none"
        >
          <img src="/logo.png" alt="Kyrav Logo Watermark 2" className="w-full h-full object-contain filter grayscale" />
        </motion.div>
      </div>

      {/* Light editorial texture (CSS grain overlay) */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-repeat bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuNSIvPgo8L3N2Zz4=')]" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column (Content) */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Headline */}
          <motion.h1
            variants={itemUpVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-brand-heading leading-[1.1] tracking-tight mb-6"
          >
            Designing Digital Experiences That Inspire, Perform, and Last.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemFadeVariants}
            className="text-base sm:text-lg md:text-xl text-brand-text max-w-xl leading-relaxed mb-8"
          >
            At Kyrav, we create thoughtfully designed websites that combine creativity, strategy, and clean development. Every project is crafted to help businesses establish a strong digital presence through responsive design, exceptional performance, and meaningful user experiences.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            variants={itemUpVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto"
          >
            <a
              href="#work"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold text-sm transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              Explore My Work
            </a>
            <Link
              to="/inquiry"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-brand-surface hover:bg-brand-border text-brand-heading border border-brand-border font-semibold text-sm transition-all transform hover:-translate-y-1"
            >
              Start Your Project
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemFadeVariants}
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-4 text-xs font-semibold uppercase tracking-wider text-brand-secondary border-t border-brand-border/60 pt-8 w-full"
          >
            <span className="flex items-center gap-2">
              <FiCheckCircle className="text-brand-accent text-sm" /> Responsive Design
            </span>
            <span className="flex items-center gap-2">
              <FiZap className="text-brand-accent text-sm" /> Performance Optimized
            </span>
            <span className="flex items-center gap-2">
              <FiSearch className="text-brand-accent text-sm" /> SEO Friendly
            </span>
            <span className="flex items-center gap-2">
              <FiLayers className="text-brand-accent text-sm" /> Modern UI/UX
            </span>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            variants={itemFadeVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 w-full text-left border-t border-brand-border/60 pt-8"
          >
            <div>
              <div className="text-3xl font-num text-brand-primary">4+</div>
              <div className="small-label text-brand-text/80">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-num text-brand-primary">100%</div>
              <div className="small-label text-brand-text/80">Responsive Websites</div>
            </div>
            <div>
              <div className="text-3xl font-num text-brand-primary">Fast</div>
              <div className="small-label text-brand-text/80">Performance Focused</div>
            </div>
            <div>
              <div className="text-3xl font-num text-brand-primary">Quality</div>
              <div className="small-label text-brand-text/80">Crafted With Care</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column - God Mode Interactive Physics Grid & Parallax Card */}
        <div 
          className="lg:col-span-5 relative flex justify-center items-center h-[520px] lg:h-auto min-h-[480px] cursor-none group/canvas"
          onMouseMove={handleContainerMouseMove}
          onMouseLeave={handleContainerMouseLeave}
        >
          {/* Interactive Physics Sandbox Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full rounded-[32px] bg-brand-surface/10 border border-brand-border/30 shadow-inner z-10"
          />

          {/* Interactive Mouse Indicator Dot inside Canvas */}
          <div className="hidden group-hover/canvas:block absolute w-4 h-4 rounded-full bg-brand-accent/40 border border-brand-accent pointer-events-none z-30 shadow-[0_0_10px_var(--color-brand-accent)] transition-all duration-75"
            style={{
              left: `${mouseCoords.x}px`,
              top: `${mouseCoords.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
