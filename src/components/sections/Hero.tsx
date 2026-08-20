'use client';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';
import Particles from '../ui/Particles';
import Typewriter from '../ui/Typewriter';
import { useRef, useState, useEffect } from 'react';

const roles = [
  'Software Engineer',
  'Flutter Developer',
  'Full Stack Developer',
  'Mobile App Developer',
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/NitinMor1', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/nitin-mor-4a22882b7/', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:nitinnitin29895@gmail.com', label: 'Email' },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Hero() {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Grid Overlay */}
      <div className="grid-overlay absolute inset-0 z-0" />

      {/* Particles */}
      <Particles />

      {/* Aurora Blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut', delay: 5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)' }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh] py-24">

          {/* ── Left: Text Content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Available badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-foreground/70 border border-foreground/10">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold leading-[1.1] tracking-tight"
            >
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span className="text-gradient">Nitin Mor</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-accent to-purple-500 rounded-full origin-left"
                />
              </span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              variants={itemVariants}
              className="text-xl sm:text-2xl lg:text-3xl font-medium text-foreground/70"
            >
              A <Typewriter words={roles} />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-foreground/60 text-base lg:text-lg leading-relaxed max-w-xl"
            >
              I craft{' '}
              <span className="text-foreground/90 font-medium">beautiful, high-performance</span>{' '}
              cross-platform applications — from pixel-perfect Flutter UIs to scalable backends.
              2+ years shipping production-grade software.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-white font-semibold hover:bg-accent/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]"
              >
                Hire Me
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" size={13} />
              </a>
              <a
                href="https://drive.google.com/file/d/1Qr1GALg0NVn9O4p2dc9hB80SqzEEaxlT/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass font-semibold hover:bg-white/5 transition-all hover:scale-105 active:scale-95 group"
              >
                <FaDownload className="group-hover:-translate-y-0.5 transition-transform" size={13} />
                Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-foreground/10 font-semibold hover:border-foreground/30 hover:bg-foreground/5 transition-all hover:scale-105 active:scale-95"
              >
                View Work
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-4">
              <span className="text-xs text-foreground/30 uppercase tracking-widest font-medium">
                Find me on
              </span>
              <div className="w-8 h-[1px] bg-foreground/20" />
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/40 transition-all hover:scale-110"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Profile Card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                className="absolute -inset-6 rounded-full border border-dashed border-accent/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                className="absolute -inset-12 rounded-full border border-dashed border-purple-500/10"
              />

              {/* Orbit dots — client-only to avoid SSR/client trig precision mismatch */}
              {mounted && [0, 60, 120, 180, 240, 300].map((deg, i) => (
                <motion.div
                  key={i}
                  className="glow-dot"
                  style={{
                    top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 160}px - 3px)`,
                    left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 160}px - 3px)`,
                  }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                />
              ))}

              {/* Profile circle */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="relative w-72 h-72 rounded-full glass-card flex items-center justify-center border-2 border-accent/30 shadow-[0_0_60px_rgba(59,130,246,0.25)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-purple-500/10 to-transparent" />
                
                {/* Photo */}
                <img 
                  src="https://avatars.githubusercontent.com/u/165056605?v=4" 
                  alt="Nitin Mor" 
                  className="w-full h-full object-cover relative z-10 p-2 rounded-full"
                />
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'linear', repeatDelay: 2 }}
                />
              </motion.div>

              {/* Floating tech badges */}
              {[
                { label: 'Flutter', color: '#02569B', top: '5%', left: '-20%', right: undefined },
                { label: 'Firebase', color: '#FFCA28', top: '75%', left: '-18%', right: undefined },
                { label: 'Node.js', color: '#339933', top: '10%', left: undefined, right: '-20%' },
                { label: 'MongoDB', color: '#47A248', top: '78%', left: undefined, right: '-20%' },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.15, type: 'spring', stiffness: 300 }}
                  style={{
                    top: badge.top,
                    left: badge.left,
                    right: badge.right,
                  }}
                  className="absolute px-3 py-1.5 rounded-full glass text-xs font-semibold border border-white/10 shadow-lg"
                >
                  <span style={{ color: badge.color }}>{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-[1.5px] h-10 bg-gradient-to-b from-foreground/30 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
