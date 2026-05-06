import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Loader – full-screen loading animation.
 * Uses inline styles as fallback so it renders even before Tailwind loads.
 */
const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0f',
      }}
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <div style={{
          width: 80,
          height: 80,
          borderRadius: 16,
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(99,102,241,0.4)',
        }}>
          <span style={{ fontSize: 28, fontWeight: 900, color: '#fff', fontFamily: 'monospace' }}>RK</span>
        </div>
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          fontSize: '1.5rem',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.25rem',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        Revanth Kumar
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '2.5rem', fontFamily: 'monospace' }}
      >
        Aspiring Software Engineer
      </motion.p>

      {/* Progress bar track */}
      <div style={{
        width: 192,
        height: 4,
        backgroundColor: '#1f2937',
        borderRadius: 9999,
        overflow: 'hidden',
      }}>
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #6366f1, #a855f7)',
            borderRadius: 9999,
            width: `${progress}%`,
          }}
          transition={{ ease: 'linear' }}
        />
      </div>

      <p style={{ color: '#4b5563', fontSize: '0.75rem', marginTop: '0.75rem', fontFamily: 'monospace' }}>
        {progress}%
      </p>
    </motion.div>
  );
};

export default Loader;
