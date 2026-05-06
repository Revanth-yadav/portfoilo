import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { navLinks } from '../data/portfolioData';

// Smooth scroll helper – works without react-scroll library
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState('hero');
  const { isDark, toggleTheme }   = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNav = (id) => {
    setActive(id);
    setMenuOpen(false);
    scrollTo(id);
  };

  const navBg = scrolled
    ? isDark
      ? 'rgba(10,10,15,0.92)'
      : 'rgba(255,255,255,0.92)'
    : 'transparent';

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        backgroundColor: navBg,
        borderBottom: scrolled ? (isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.08)') : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

        {/* Logo */}
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => handleNav('hero')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#6366f1,#a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fff', fontFamily: 'monospace' }}>RK</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: isDark ? '#fff' : '#111', fontFamily: 'Inter,sans-serif' }}>
            Revanth<span style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.</span>
          </span>
        </motion.button>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
          {navLinks.map((link) => (
            <button
              key={link.to}
              onClick={() => handleNav(link.to)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '6px 12px', borderRadius: 8, fontSize: '0.875rem', fontWeight: 500,
                color: active === link.to ? '#818cf8' : (isDark ? '#9ca3af' : '#6b7280'),
                transition: 'color 0.2s',
                fontFamily: 'Inter,sans-serif',
              }}
              onMouseEnter={e => e.target.style.color = isDark ? '#fff' : '#111'}
              onMouseLeave={e => e.target.style.color = active === link.to ? '#818cf8' : (isDark ? '#9ca3af' : '#6b7280')}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            style={{
              background: isDark ? 'rgba(255,255,255,0.06)' : '#f3f4f6',
              border: 'none', cursor: 'pointer', padding: 8, borderRadius: 10,
              color: isDark ? '#facc15' : '#374151', display: 'flex', alignItems: 'center',
            }}
          >
            {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
          </motion.button>

          {/* Mobile hamburger */}
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            style={{
              background: isDark ? 'rgba(255,255,255,0.06)' : '#f3f4f6',
              border: 'none', cursor: 'pointer', padding: 8, borderRadius: 10,
              color: isDark ? '#fff' : '#111', display: 'flex', alignItems: 'center',
            }}
          >
            {menuOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              overflow: 'hidden',
              backgroundColor: isDark ? 'rgba(10,10,15,0.97)' : 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              borderBottom: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ padding: '8px 16px 12px' }}>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNav(link.to)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: '10px 16px', borderRadius: 10, fontSize: '0.9rem', fontWeight: 500,
                    color: isDark ? '#d1d5db' : '#374151', fontFamily: 'Inter,sans-serif',
                  }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
