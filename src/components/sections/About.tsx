'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { label: 'Years Experience', value: 2, suffix: '+' },
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Technologies', value: 10, suffix: '+' },
  { label: 'Packages Published', value: 2, suffix: '' },
];

const technologies = [
  "Flutter", "Dart", "Firebase", "Node.js", "MongoDB",
  "REST APIs", "Clean Architecture", "MVVM", "OpenAI APIs", "Google Maps APIs"
];

function Counter({ from, to, suffix }: { from: number, to: number, suffix: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let start = from;
      const duration = 2000;
      const increment = (to - from) / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= to) {
          clearInterval(timer);
          setCount(to);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, from, to]);

  return (
    <span ref={nodeRef}>
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-lg text-foreground/80 leading-relaxed"
          >
            <p>
              I am a passionate <span className="text-accent font-semibold">Software Engineer</span> and <span className="text-accent font-semibold">Flutter Developer</span> with over 2 years of professional experience building scalable, robust, and beautiful applications.
            </p>
            <p>
              My expertise spans across mobile application development, frontend architectures, and backend integrations. I love solving complex problems and turning ideas into reality through clean, maintainable code.
            </p>
            
            <div className="pt-4">
              <h3 className="text-xl font-heading font-semibold mb-4 text-foreground">Core Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 rounded-full glass text-sm font-medium hover:bg-accent hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2 group-hover:scale-110 transition-transform">
                  <Counter from={0} to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm md:text-base font-medium text-foreground/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
