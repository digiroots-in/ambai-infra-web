'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './HeroSection.module.css';
import Reveal from './Reveal';

export default function HeroSection() {
  const headlineWords = "Moving The Earth.".split(" ");

  return (
    <section className={styles.heroSection}>
      <div className={styles.gridOverlay}></div>

      <div className={`container ${styles.contentWrapper}`}>
        <div className={styles.metaWrap}>
          <Reveal>
            <div className={styles.meta}>
              <span className={styles.dot}></span>
              Kolhapur, South Maharashtra &mdash; Est. 2010
            </div>
          </Reveal>
        </div>

        <motion.h1 
          className={styles.massiveTitle}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {headlineWords.map((word, index) => (
            <span key={index} className={styles.wordMask}>
              <motion.span
                className={styles.word}
                variants={{
                  hidden: { y: "110%" },
                  visible: { y: "0%", transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1] } }
                }}
              >
                {word}&nbsp;
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className={styles.bottomSplit}>
          <Reveal delay={0.3}>
            <p className={styles.lede}>
              Canal work, dam work, excavation, earthmoving and road work &mdash; executed by trained crews and high-tech equipment. Built on trust, focused on quality.
            </p>
          </Reveal>
          
          <Reveal delay={0.4}>
            <div className={styles.ctaGroup}>
              <Link href="/projects" className={styles.btnSolid}>
                View Projects <ArrowRight size={18} strokeWidth={2} />
              </Link>
              <Link href="/contact" className={styles.btnLine}>
                Talk to Us
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
