'use client';
import { motion } from 'framer-motion';
import { FaDownload, FaEye, FaFilePdf } from 'react-icons/fa';

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            My <span className="text-accent">Resume</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-foreground/60 max-w-xl mx-auto">
            A concise overview of my professional experience, skills, and education.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-purple-500 rounded-t-3xl" />
          
          {/* Resume Preview Mock */}
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-heading font-bold text-accent mb-1">Nitin Mor</h3>
                <p className="text-foreground/60 text-sm">Software Engineer | Flutter Developer</p>
              </div>
              
              <div>
                <h4 className="font-heading font-semibold text-sm uppercase tracking-widest text-foreground/40 mb-3">Experience</h4>
                <div className="space-y-3">
                  {[
                    { role: 'Software Engineer', company: 'Current Company', period: 'June 2026 – Present' },
                    { role: 'Flutter Developer Intern', company: 'Internship', period: 'March 2024 – May 2026' },
                  ].map((exp, i) => (
                    <div key={i} className="border-l border-accent/40 pl-4">
                      <p className="font-semibold text-sm">{exp.role}</p>
                      <p className="text-foreground/50 text-xs">{exp.company} • {exp.period}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-sm uppercase tracking-widest text-foreground/40 mb-3">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {['Flutter', 'Dart', 'Firebase', 'Node.js', 'MongoDB', 'REST APIs'].map((skill, i) => (
                    <span key={i} className="px-3 py-1 text-xs rounded-full glass">{skill}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-center h-full flex-col gap-6">
                <div className="w-32 h-40 glass rounded-xl flex flex-col items-center justify-center gap-2 border border-accent/20">
                  <FaFilePdf size={40} className="text-accent" />
                  <span className="text-xs font-medium text-foreground/50">Resume.pdf</span>
                </div>
                <div className="flex gap-4">
                  <motion.a
                    href="https://drive.google.com/file/d/1Qr1GALg0NVn9O4p2dc9hB80SqzEEaxlT/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                  >
                    <FaDownload /> Download
                  </motion.a>
                  <motion.a
                    href="https://drive.google.com/file/d/1Qr1GALg0NVn9O4p2dc9hB80SqzEEaxlT/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-full glass font-semibold text-sm hover:bg-foreground/10 transition-all"
                  >
                    <FaEye /> View
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
