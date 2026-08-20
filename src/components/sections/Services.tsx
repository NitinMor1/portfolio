'use client';
import { motion } from 'framer-motion';
import { FaMobile, FaGlobe, FaPlug, FaFire, FaServer, FaLayerGroup, FaPaintBrush, FaBolt } from 'react-icons/fa';

const services = [
  {
    icon: FaMobile,
    color: '#02569B',
    title: 'Flutter App Development',
    description: 'Cross-platform native-feel apps for iOS and Android with clean architecture and peak performance.',
  },
  {
    icon: FaGlobe,
    color: '#34d399',
    title: 'Flutter Web Development',
    description: 'Responsive, high-performance web applications using Flutter Web with seamless UX.',
  },
  {
    icon: FaPlug,
    color: '#f59e0b',
    title: 'API Integration',
    description: 'Connecting your app to third-party APIs, REST services, Google Maps, payment gateways, and AI platforms.',
  },
  {
    icon: FaFire,
    color: '#FFCA28',
    title: 'Firebase Development',
    description: 'Real-time databases, authentication, cloud functions, push notifications, and Firebase analytics.',
  },
  {
    icon: FaServer,
    color: '#339933',
    title: 'Backend Development',
    description: 'Scalable and secure Node.js backends with Express, MongoDB, and RESTful API architecture.',
  },
  {
    icon: FaLayerGroup,
    color: '#8b5cf6',
    title: 'Full Stack Development',
    description: 'End-to-end product development from UI design to backend infrastructure — fully handled.',
  },
  {
    icon: FaPaintBrush,
    color: '#ec4899',
    title: 'UI Implementation',
    description: 'Pixel-perfect, beautiful UI implementations from Figma or design references into working code.',
  },
  {
    icon: FaBolt,
    color: '#06b6d4',
    title: 'Performance Optimization',
    description: 'Profiling, fixing jank, reducing build size, and ensuring 60fps buttery-smooth applications.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-2/3 h-1/2 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            What I <span className="text-accent">Offer</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-foreground/60 max-w-xl mx-auto">
            From concept to launch — I deliver high-quality software solutions tailored for your needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.03, y: -6 }}
              className="glass-card rounded-2xl p-7 relative overflow-hidden group"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${service.color}12, transparent 65%)` }}
              />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <service.icon size={26} style={{ color: service.color }} />
              </div>
              <h3 className="font-heading font-bold text-lg mb-3">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
