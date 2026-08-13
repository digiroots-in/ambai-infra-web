'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial minimum delay for the loader effect, plus waiting for ready state
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.classList.add('page-loaded');
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          className="page-loader"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.8, 0, 0.2, 1] }}
        >
          <div className="loader-content">
            <div className="loader-spinner"></div>
            <div className="loader-text">AMBAAI INFRASTRUCTURE</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
