'use client';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaCode, FaCertificate, FaBox, FaBriefcase } from 'react-icons/fa';

const achievements = [
  {
    icon: FaBox,
    color: '#3b82f6',
    title: 'Flutter Packages',
    value: '2+',
    description: 'Open-source packages published on pub.dev',
  },
  {
    icon: FaBriefcase,
    color: '#8b5cf6',
    title: 'Professional Experience',
    value: '2+ Yrs',
    description: 'Building production-grade apps for enterprise clients',
  },
  {
    icon: FaCode,
    color: '#34d399',
    title: 'Projects Shipped',
    value: '15+',
    description: 'End-to-end applications developed and deployed',
  },
  {
    icon: FaTrophy,
    color: '#f59e0b',
    title: 'Technologies Mastered',
    value: '20+',
    description: 'From Flutter & Dart to Node.js, Firebase, and AI APIs',
  },
  {
    icon: FaStar,
    color: '#ec4899',
    title: 'Open Source Contributions',
    value: '5+',
    description: 'Contributing to the Flutter and Dart ecosystem',
  },
  {
    icon: FaCertificate,
    color: '#06b6d4',
    title: 'Certifications',
    value: '3+',
    description: 'Professional certifications in Flutter & Cloud technologies',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-pink-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Achievements &amp; <span className="text-accent">Milestones</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${item.color}12, transparent 70%)` }}
              />
              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
                <div>
                  <div className="text-3xl font-heading font-extrabold mb-1" style={{ color: item.color }}>
                    {item.value}
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
