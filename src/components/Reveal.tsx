'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function Reveal({ children, className = "", delay = 0, style = {} }: { children: ReactNode, className?: string, delay?: number, style?: React.CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
