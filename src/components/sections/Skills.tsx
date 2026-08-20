'use client';
import { motion } from 'framer-motion';
import { 
  SiFlutter, SiDart, SiFirebase, SiNodedotjs, SiMongodb, 
  SiPostgresql, SiExpress, SiGit, SiGithub 
} from 'react-icons/si';
import { FaMobileAlt, FaMapMarkedAlt, FaCodeBranch, FaLaptopCode } from 'react-icons/fa';

const skills = [
  { name: 'Flutter', icon: SiFlutter, color: '#02569B', level: 90 },
  { name: 'Dart', icon: SiDart, color: '#0175C2', level: 85 },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', level: 85 },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933', level: 75 },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 80 },
  { name: 'SQL', icon: SiPostgresql, color: '#336791', level: 70 },
  { name: 'Express.js', icon: SiExpress, color: '#FFFFFF', level: 75 },
  { name: 'OpenAI APIs', icon: FaCodeBranch, color: '#412991', level: 80 },
  { name: 'REST APIs', icon: FaCodeBranch, color: '#FF6C37', level: 90 },
  { name: 'Git', icon: SiGit, color: '#F05032', level: 85 },
  { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', level: 85 },
  { name: 'Google Maps', icon: FaMapMarkedAlt, color: '#4285F4', level: 80 },
  { name: 'Mobile Dev', icon: FaMobileAlt, color: '#3b82f6', level: 95 },
  { name: 'Flutter Web', icon: FaLaptopCode, color: '#02569B', level: 85 },
];

const stateManagements = ['Riverpod', 'BLoC', 'Provider', 'GetX', 'Clean Architecture', 'MVVM'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-foreground/60 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, including programming languages, frameworks, and architecture patterns.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 group cursor-pointer relative overflow-hidden"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: skill.color }}
              />
              <skill.icon 
                size={48} 
                className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ color: skill.color }}
              />
              <span className="font-medium text-sm md:text-base text-foreground/90">{skill.name}</span>
              
              {/* Progress bar line */}
              <div className="w-full bg-background rounded-full h-1.5 mt-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-heading font-semibold mb-6 text-center text-foreground/80">Architecture & State Management</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {stateManagements.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 rounded-full border border-foreground/10 bg-foreground/5 backdrop-blur-md font-medium hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
