import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Hero = () => {
  const { isDark } = useTheme();
  const canvasRef = useRef(null);

  // ── Particle canvas ─────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.floor((window.innerWidth * window.innerHeight) / 15000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        o: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${p.o})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.07 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const bg = isDark
    ? 'linear-gradient(-45deg,#0a0a0f,#13131f,#1a1a2e,#16213e)'
    : 'linear-gradient(135deg,#eef2ff,#ffffff,#f5f3ff)';

  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: bg }}>

      {/* Particles */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: -160, right: -160, width: 400, height: 400, borderRadius: '50%', background: 'rgba(99,102,241,0.15)', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: -160, left: -160, width: 400, height: 400, borderRadius: '50%', background: 'rgba(168,85,247,0.12)', filter: 'blur(80px)' }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
        <motion.div variants={container} initial="hidden" animate="visible">

          {/* Available badge */}
          <motion.div variants={item} style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 16px', borderRadius: 9999, fontSize: '0.8rem', fontWeight: 500,
              background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
              color: '#818cf8', fontFamily: 'Inter,sans-serif',
            }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={item} style={{ fontSize: '1rem', fontFamily: 'monospace', color: isDark ? '#9ca3af' : '#6b7280', marginBottom: 8 }}>
            Hello, World! 👋
          </motion.p>

          {/* Name */}
          <motion.h1 variants={item} style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 900, lineHeight: 1.1,
            color: isDark ? '#fff' : '#111', marginBottom: 16, fontFamily: 'Inter,sans-serif',
          }}>
            I'm{' '}
            <span style={{
              background: 'linear-gradient(135deg,#6366f1,#a855f7,#ec4899)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Revanth Kumar
            </span>
          </motion.h1>

          {/* Typing animation */}
          <motion.div variants={item} style={{ fontSize: 'clamp(1rem,3vw,1.4rem)', fontWeight: 600, marginBottom: 20, minHeight: 36 }}>
            <TypeAnimation
              sequence={[
                'Aspiring Software Engineer', 2000,
                'Java & DSA Enthusiast', 2000,
                'Backend Developer', 2000,
                'Problem Solver', 2000,
                'B.Tech CSE (Data Science)', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{ color: isDark ? '#818cf8' : '#6366f1', fontFamily: 'Inter,sans-serif' }}
            />
          </motion.div>

          {/* Description */}
          <motion.p variants={item} style={{
            fontSize: '1rem', maxWidth: 600, margin: '0 auto 2.5rem',
            lineHeight: 1.7, color: isDark ? '#9ca3af' : '#6b7280', fontFamily: 'Inter,sans-serif',
          }}>
            Computer Science undergraduate specializing in Data Science. Passionate about
            building efficient backend systems and solving complex algorithmic problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 40 }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('projects')}
              style={{
                padding: '12px 28px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg,#6366f1,#a855f7)', color: '#fff',
                fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 8,
                fontFamily: 'Inter,sans-serif',
              }}
            >
              View Projects <FiArrowDown size={16} />
            </motion.button>

            <motion.a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '12px 28px', borderRadius: 12, cursor: 'pointer',
                border: `2px solid ${isDark ? 'rgba(99,102,241,0.5)' : '#6366f1'}`,
                color: isDark ? '#818cf8' : '#6366f1', background: 'transparent',
                fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 8,
                textDecoration: 'none', fontFamily: 'Inter,sans-serif',
              }}
            >
              <FiDownload size={16} /> Download Resume
            </motion.a>
          </motion.div>

          {/* Social icons */}
          <motion.div variants={item} style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            {[
              { icon: FiGithub,   href: personalInfo.github,              label: 'GitHub' },
              { icon: FiLinkedin, href: personalInfo.linkedin,            label: 'LinkedIn' },
              { icon: FiMail,     href: `mailto:${personalInfo.email}`,   label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                aria-label={label}
                style={{
                  padding: 12, borderRadius: 12, display: 'flex', alignItems: 'center',
                  background: isDark ? 'rgba(255,255,255,0.05)' : '#fff',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e5e7eb',
                  color: isDark ? '#9ca3af' : '#6b7280', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', cursor: 'pointer' }}
        onClick={() => scrollTo('about')}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: isDark ? '#4b5563' : '#9ca3af' }}
        >
          <span style={{ fontSize: '0.7rem', fontFamily: 'monospace' }}>scroll</span>
          <FiArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
