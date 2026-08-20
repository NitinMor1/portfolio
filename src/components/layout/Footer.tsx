'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-8 border-t border-foreground/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-12">
          <Link href="/" className="text-2xl font-heading font-bold tracking-tighter group">
            <span className="text-foreground group-hover:text-accent transition-colors">Nitin</span>
            <span className="text-accent">Mor</span>
            <span className="text-accent">.</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-foreground/50 hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {[
              { icon: FaGithub, href: 'https://github.com/NitinMor1', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://www.linkedin.com/in/nitin-mor-4a22882b7/', label: 'LinkedIn' },
              { icon: FaEnvelope, href: 'mailto:hello@example.com', label: 'Email' },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/50 transition-all hover:scale-110"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-foreground/5">
          <p className="text-foreground/40 text-sm text-center">
            © {new Date().getFullYear()} Portfolio. Built with Next.js, Tailwind CSS &amp; Framer Motion.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="w-10 h-10 glass rounded-full flex items-center justify-center text-foreground/50 hover:text-accent hover:border-accent/50 transition-all"
          >
            <FaArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
