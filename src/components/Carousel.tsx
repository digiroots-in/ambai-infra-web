'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Carousel.module.css';

const slides = [
  {
    image: "/images/hero-highway.jpg",
    alt: "Newly built four-lane highway running through green countryside",
    eyebrow: "Roads & Highways",
    title: "152 KM+ of Road Development",
  },
  {
    image: "/images/hero-roadwork.jpg",
    alt: "Road embankment work with soil compactor and dump truck",
    eyebrow: "Roads & Highways",
    title: "Highways & Embankment Works",
  },
  {
    image: "/images/quarry-excavation.jpg",
    alt: "Heavy excavation operations at a quarry site",
    eyebrow: "Quarry & Excavation",
    title: "Large-Scale Earthmoving Operations",
  },
  {
    image: "/images/quarry-lake.jpg",
    alt: "Large open earthwork site with water-filled excavation pit",
    eyebrow: "Canal & Dam Earthwork",
    title: "Precision Excavation & Handling",
  },
  {
    image: "/images/fleet-wide.jpg",
    alt: "Ambaai Infrastructure fleet of trucks at a project site",
    eyebrow: "Fleet & Equipment",
    title: "High-Tech Machinery & Fleet",
  },
];

const DELAY = 5000;

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const progressRef = useRef(0);
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const [progresses, setProgresses] = useState<number[]>(slides.map(() => 0));

  const goTo = (idx: number) => {
    setCurrent((idx + slides.length) % slides.length);
    progressRef.current = 0;
    setProgresses(slides.map((_, i) => (i < idx ? 100 : 0)));
  };

  const nextSlide = () => {
    setCurrent((prev) => {
      const nextIdx = (prev + 1) % slides.length;
      setProgresses(slides.map((_, i) => (i < nextIdx && nextIdx !== 0 ? 100 : 0)));
      return nextIdx;
    });
    progressRef.current = 0;
  };

  useEffect(() => {
    const updateProgress = (time: number) => {
      if (lastTimeRef.current != null && !isPaused) {
        const deltaTime = time - lastTimeRef.current;
        progressRef.current += (deltaTime / DELAY) * 100;

        if (progressRef.current >= 100) {
          progressRef.current = 0;
          nextSlide();
        }

        setProgresses((prev) => {
          const newProgresses = [...prev];
          newProgresses[current] = progressRef.current;
          return newProgresses;
        });
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(updateProgress);
    };

    requestRef.current = requestAnimationFrame(updateProgress);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [current, isPaused]);

  return (
    <section
      className={styles.carouselSection}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.backgrounds}>
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            className={styles.slideBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <motion.img
              src={slides[current].image}
              alt={slides[current].alt}
              className={styles.slideImg}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "linear" }}
            />
            {/* Atmospheric gradient overlay */}
            <div className={styles.gradientOverlay}></div>
            <div className={styles.vignetteOverlay}></div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={`container ${styles.overlayContainer}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className={styles.textContent}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className={styles.eyebrow}>{slides[current].eyebrow}</span>
            <h2 className={styles.title}>{slides[current].title}</h2>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Glass Controls */}
      <div className={styles.controlsWrapper}>
        <div className={styles.glassControls}>
          <div className={styles.slideInfo}>
            <span className={styles.slideIdx}>{(current + 1).toString().padStart(2, '0')}</span>
            <span className={styles.slideLabel}>{slides[current].title}</span>
          </div>

          <div className={styles.progressBars}>
            {slides.map((_, i) => (
              <button
                key={i}
                className={styles.progressTrack}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
              >
                <div
                  className={styles.progressFill}
                  style={{ '--progress': `${progresses[i]}%` } as React.CSSProperties}
                />
              </button>
            ))}
          </div>

          <div className={styles.arrows}>
            <button onClick={() => goTo(current - 1)} className={styles.arrowBtn} aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => goTo(current + 1)} className={styles.arrowBtn} aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
