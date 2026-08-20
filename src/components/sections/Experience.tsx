'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FaBriefcase, FaHospital, FaMobile, FaGlobe, FaPlug, FaLock, FaCreditCard, FaFire, FaShieldAlt, FaChartLine } from 'react-icons/fa';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Current Position',
    period: 'June 2026 – Present',
    type: 'Full-time',
    icon: FaBriefcase,
    color: '#3b82f6',
    responsibilities: [
      { icon: FaHospital, text: 'Healthcare Application Development' },
      { icon: FaMobile, text: 'Flutter Mobile Applications' },
      { icon: FaGlobe, text: 'Flutter Web Applications' },
      { icon: FaPlug, text: 'API Integration' },
      { icon: FaChartLine, text: 'Performance Optimization' },
    ],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Internship',
    period: 'March 2024 – May 2026',
    type: 'Internship',
    icon: FaBriefcase,
    color: '#8b5cf6',
    responsibilities: [
      { icon: FaLock, text: 'Authentication Systems' },
      { icon: FaCreditCard, text: 'Payment Integrations' },
      { icon: FaFire, text: 'Firebase Services' },
      { icon: FaShieldAlt, text: 'Role Based Access Control' },
      { icon: FaHospital, text: 'Medical Workflow Management' },
    ],
  },
];

function TimelineItem({ exp, index }: { exp: typeof experiences[0], index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={`flex items-start gap-8 mb-16 ${isLeft ? 'flex-row' : 'flex-row-reverse'} md:flex-row`}
    >
      {/* Connector */}
      <div className="hidden md:flex flex-col items-center gap-2">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="w-14 h-14 rounded-full glass flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)] border border-accent/30 z-10"
          style={{ backgroundColor: `${exp.color}20`, borderColor: `${exp.color}40` }}
        >
          <exp.icon size={22} style={{ color: exp.color }} />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex-1 glass-card rounded-2xl p-8 group hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: exp.color }} />
        
        <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground">{exp.role}</h3>
            <p className="text-foreground/60 text-sm">{exp.company}</p>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: `${exp.color}20`, color: exp.color }}>
              {exp.type}
            </span>
            <p className="text-foreground/50 text-xs mt-1">{exp.period}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {exp.responsibilities.map((resp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 text-sm text-foreground/70"
            >
              <resp.icon size={14} style={{ color: exp.color, flexShrink: 0 }} />
              <span>{resp.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Work <span className="text-accent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-foreground/60 max-w-xl mx-auto">
            My professional journey building real-world applications at scale.
          </p>
        </motion.div>

        <div className="relative">
          {/* Center Timeline Line */}
          <div className="hidden md:block absolute left-[3.25rem] top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent via-purple-500 to-transparent opacity-30" />

          {experiences.map((exp, i) => (
            <TimelineItem key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
