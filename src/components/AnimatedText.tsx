'use client';
import { motion } from 'framer-motion';

export default function AnimatedText({ text, className = "", style = {} }: { text: string, className?: string, style?: any }) {
  const words = text.split(" ");

  return (
    <motion.h1 
      className={`stagger-text ${className}`} 
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } }
      }}
    >
      {words.map((word, index) => (
        <span key={index} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '8px', verticalAlign: 'bottom' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            variants={{
              hidden: { y: "110%" },
              visible: { y: "0%", transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } }
            }}
          >
            {word === "South Maharashtra's" ? "South\u00A0Maharashtra's" : word}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}
