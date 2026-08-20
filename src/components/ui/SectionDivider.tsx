'use client';
import { motion } from 'framer-motion';

interface SectionDividerProps {
  flip?: boolean;
}

export default function SectionDivider({ flip }: SectionDividerProps) {
  return (
    <div className={`relative w-full h-16 overflow-hidden pointer-events-none ${flip ? 'scale-y-[-1]' : ''}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      </div>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
        className="absolute top-1/2 left-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
    </div>
  );
}
