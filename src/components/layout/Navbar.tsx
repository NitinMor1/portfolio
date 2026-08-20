'use client';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'experience', 'projects', 'achievements', 'services', 'resume', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className={`transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-300 ${
              scrolled ? 'glass-card shadow-2xl shadow-black/30' : 'bg-transparent'
            }`}>
              {/* Logo */}
              <Link href="/" className="text-xl font-heading font-extrabold tracking-tighter group">
                <span className="text-foreground group-hover:text-accent transition-colors">Port</span>
                <span className="text-accent">folio</span>
                <span className="text-accent">.</span>
              </Link>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const sectionId = link.href.replace('#', '');
                  const isActive = activeSection === sectionId;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                        isActive ? 'text-accent' : 'text-foreground/60 hover:text-foreground'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-pill"
                          className="absolute inset-0 bg-accent/10 rounded-xl"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{link.name}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                {/* Hire Me CTA */}
                <Link
                  href="#contact"
                  className="hidden md:inline-flex items-center px-5 py-2 rounded-xl bg-accent/10 text-accent text-sm font-semibold hover:bg-accent hover:text-white transition-all duration-200 border border-accent/20 hover:border-accent"
                >
                  Hire Me ✦
                </Link>

                {/* Mobile menu toggle */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle menu"
                  className="md:hidden w-10 h-10 glass rounded-xl flex items-center justify-center text-foreground/70 hover:text-accent transition-colors"
                >
                  {mobileOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
                </button>
              </div>
            </nav>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-purple-500 to-cyan-500 origin-left"
          style={{ scaleX }}
        />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-4 right-4 z-40 glass-card rounded-2xl p-6 shadow-2xl shadow-black/50 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-foreground/70 hover:text-accent hover:bg-accent/10 transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-foreground/10 mt-2 pt-4">
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full py-3 rounded-xl bg-accent text-white font-semibold text-sm"
                >
                  Hire Me ✦
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
