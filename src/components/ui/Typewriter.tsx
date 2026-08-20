'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Guard: nothing to render if words is empty
  if (!words.length) return null;

  // Always resolve against a valid word — prevents undefined during index reset
  const currentWord = words[index % words.length];

  useEffect(() => {
    if (subIndex === currentWord.length + 1 && !reverse) {
      // Finished typing — pause then start deleting
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      // Finished deleting — advance to next word
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const delay = reverse
      ? 50
      : Math.max(80, Math.random() * 120);

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (reverse ? -1 : 1)),
      delay
    );
    return () => clearTimeout(timeout);
  }, [subIndex, reverse, currentWord, words.length]);

  return (
    <span className="text-accent font-semibold text-gradient inline-block min-w-[20px]">
      {currentWord.substring(0, subIndex)}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[3px] h-[1em] bg-accent align-middle ml-1"
      />
    </span>
  );
}
