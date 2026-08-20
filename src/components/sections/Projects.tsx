'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { SiFlutter, SiDart, SiFirebase, SiNodedotjs, SiMongodb, SiReact } from 'react-icons/si';

const GITHUB = 'https://github.com/NitinMor1';

const projects = [
  {
    id: 1,
    title: 'DevLens',
    subtitle: 'Flutter Dependency Visualizer',
    description: 'A powerful published Flutter package that visualizes project dependency graphs interactively. Supports large project analysis with an elegant, performant UI.',
    longDesc: 'DevLens is a Flutter package published on pub.dev that allows developers to visualize their project\'s dependency graph in an interactive, beautiful interface. It supports large-scale project analysis, helping teams understand complex dependency trees, circular dependencies, and unused packages at a glance.',
    tags: ['Flutter', 'Dart', 'Published Package', 'Open Source'],
    icons: [SiFlutter, SiDart],
    color: '#02569B',
    emoji: '🔍',
    github: `${GITHUB}/devlens`,
    live: null,
    highlights: ['Interactive dependency graph', 'Large project support', 'Published on pub.dev', 'Open Source'],
  },
  {
    id: 2,
    title: 'Healthcare Management System',
    subtitle: 'Enterprise Platform for Axon',
    description: 'A comprehensive hospital management system built for Axon, covering OPD, IPD, Pharmacy, Diagnostics, Radiology, Finance, HRMS, Dynamic Forms, and Role Based Access Control.',
    longDesc: 'Built for Axon — a full-featured, enterprise-grade Healthcare Management System developed with Flutter for both mobile and web. The platform encompasses complete hospital operations including outpatient (OPD) and inpatient (IPD) management, pharmacy dispensing, diagnostic laboratory, radiology reports, financial management, HR & payroll, dynamic form builder, and granular role-based access control.',
    tags: ['Flutter', 'Firebase', 'REST APIs', 'Clean Architecture'],
    icons: [SiFlutter, SiFirebase],
    color: '#34d399',
    emoji: '🏥',
    github: null,
    live: null,
    highlights: ['Built for Axon', 'OPD & IPD Management', 'Pharmacy & Diagnostics', 'Radiology Module', 'Finance & HRMS', 'Role Based Access Control', 'Dynamic Forms'],
  },
  {
    id: 3,
    title: 'ProctorAI',
    subtitle: 'AI-Assisted Remote Proctoring',
    description: 'An AI-powered remote proctoring application featuring real-time face detection, Firebase integration, and a Node.js + MongoDB backend for secure exam monitoring.',
    longDesc: 'ProctorAI is a cutting-edge remote proctoring solution that uses AI for real-time face detection and behavioral analysis during online exams. Built with Flutter for the frontend, Firebase for real-time event streaming, and a Node.js + MongoDB backend for robust data persistence and analytics.',
    tags: ['Flutter', 'Node.js', 'MongoDB', 'Firebase', 'AI', 'OpenAI'],
    icons: [SiFlutter, SiNodedotjs, SiMongodb, SiFirebase],
    color: '#8b5cf6',
    emoji: '🤖',
    github: `${GITHUB}/ProctorAI`,
    live: null,
    highlights: ['AI Face Detection', 'Real-time Monitoring', 'Firebase Streaming', 'Node.js Backend', 'MongoDB Storage'],
  },
  {
    id: 4,
    title: 'ME App',
    subtitle: 'AI-Powered Healthcare App',
    description: 'A patient-facing healthcare application integrating OpenAI for intelligent health guidance, with robust authentication, responsive UI, and comprehensive API integrations.',
    longDesc: 'ME App is a personal healthcare companion application built with Flutter. It integrates OpenAI APIs for intelligent health guidance and recommendations, provides a clean and responsive UI for both mobile and web, features secure multi-factor authentication, and connects to a comprehensive healthcare backend for real patient data.',
    tags: ['Flutter', 'OpenAI', 'REST APIs', 'Firebase'],
    icons: [SiFlutter, SiFirebase],
    color: '#f59e0b',
    emoji: '💊',
    github: null,
    live: null,
    highlights: ['OpenAI Integration', 'Responsive UI', 'Authentication', 'API Integration'],
  },
  {
    id: 5,
    title: 'Foodie',
    subtitle: 'Food Delivery Application',
    description: 'A full-featured food delivery app with restaurant browsing, cart management, real-time order tracking, and a smooth, modern UI for a seamless ordering experience.',
    longDesc: 'Foodie is a modern food delivery application built to give users a fast, intuitive way to browse restaurants, customize orders, and track deliveries in real time. Features include restaurant listings, category filters, cart & checkout flow, order history, and a beautifully crafted UI with smooth animations.',
    tags: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    icons: [SiFlutter, SiFirebase],
    color: '#ef4444',
    emoji: '🍔',
    github: `${GITHUB}/Foodie`,
    live: null,
    highlights: ['Restaurant Browsing', 'Cart Management', 'Order Tracking', 'Category Filters', 'Smooth Animations'],
  },
  {
    id: 6,
    title: 'FStore Explorer',
    subtitle: 'Online Clothing Store',
    description: 'An e-commerce clothing store app with product browsing, filtering by category, add-to-cart, wishlist, and a seamless online shopping experience.',
    longDesc: 'FStore Explorer is a full-featured e-commerce application focused on clothing and fashion. Users can browse a curated catalogue, filter by category, size, and price, add items to their wishlist or cart, and proceed through a clean checkout experience. The app is built with a clean, modern UI emphasizing product imagery.',
    tags: ['Flutter', 'Dart', 'Firebase', 'E-Commerce'],
    icons: [SiFlutter, SiDart],
    color: '#ec4899',
    emoji: '👗',
    github: `${GITHUB}/fstore_explorer`,
    live: null,
    highlights: ['Product Catalogue', 'Category Filters', 'Wishlist', 'Cart & Checkout', 'Clean UI'],
  },
  {
    id: 7,
    title: 'Clone Projects',
    subtitle: 'UI Clones & Practice Apps',
    description: 'A collection of popular app UI clones built to sharpen frontend skills — recreating real-world apps with pixel-perfect layouts and smooth interactions.',
    longDesc: 'A series of high-fidelity UI clone projects demonstrating strong frontend fundamentals. Each clone reproduces the layout, animations, and interactions of well-known applications, showcasing an eye for detail and ability to reverse-engineer complex interfaces from scratch.',
    tags: ['Flutter', 'React', 'UI/UX', 'Frontend'],
    icons: [SiFlutter, SiReact],
    color: '#06b6d4',
    emoji: '🖥️',
    github: GITHUB,
    live: null,
    highlights: ['Pixel-perfect layouts', 'Smooth interactions', 'Multiple platforms', 'Real-world app clones'],
  },
];

function ProjectModal({ project, onClose }: { project: typeof projects[0], onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card rounded-3xl p-8 max-w-2xl w-full relative overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ backgroundColor: project.color }} />

        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-foreground/10 rounded-full transition-colors">
          <FaTimes />
        </button>

        <div className="text-5xl mb-4">{project.emoji}</div>
        <h3 className="text-3xl font-heading font-bold mb-2" style={{ color: project.color }}>{project.title}</h3>
        <p className="text-foreground/60 text-sm mb-4">{project.subtitle}</p>
        <p className="text-foreground/80 leading-relaxed mb-6">{project.longDesc}</p>

        <div className="mb-6">
          <h4 className="font-heading font-semibold mb-3 text-foreground/90">Key Features</h4>
          <div className="grid grid-cols-2 gap-2">
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-foreground/70">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: project.color }} />
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((t, i) => (
            <span key={i} className="px-3 py-1 rounded-full text-xs font-medium glass" style={{ color: project.color }}>
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground/10 hover:bg-foreground/20 font-medium text-sm transition-colors"
            >
              <FaGithub /> GitHub
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-colors text-white"
              style={{ backgroundColor: project.color }}
            >
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-foreground/60 max-w-xl mx-auto">
            Real-world applications built with passion, precision, and cutting-edge technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedProject(project)}
              className="glass-card rounded-3xl p-8 cursor-pointer group relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl transition-all duration-300 group-hover:h-1.5" style={{ backgroundColor: project.color }} />
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${project.color}15, transparent 70%)` }} />

              <div className="flex items-start justify-between mb-6">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{project.emoji}</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 hover:bg-foreground/10 rounded-full transition-colors">
                      <FaGithub size={16} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 hover:bg-foreground/10 rounded-full transition-colors">
                      <FaExternalLinkAlt size={14} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-heading font-bold mb-1" style={{ color: project.color }}>{project.title}</h3>
              <p className="text-foreground/50 text-xs mb-3">{project.subtitle}</p>
              <p className="text-foreground/70 text-sm leading-relaxed mb-5 line-clamp-3">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full text-xs font-medium glass"
                    style={{ color: project.color }}>
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium glass text-foreground/40">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="mt-4 text-xs text-foreground/30 group-hover:text-foreground/60 transition-colors flex items-center gap-1">
                <span>Click to learn more</span>
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-12"
        >
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full glass border border-foreground/10 font-semibold hover:border-accent/50 hover:text-accent transition-all hover:scale-105 group"
          >
            <FaGithub size={18} />
            View All Projects on GitHub
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
