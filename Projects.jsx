import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import { HiCheckCircle } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { projects, personalInfo } from '../data/portfolioData';

/**
 * Projects – premium full-width cards with gradient accents,
 * alternating layout, and clean hover effects.
 */
const Projects = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const gradients = [
    { bg: 'linear-gradient(135deg,#6366f1,#a855f7)', light: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.3)' },
    { bg: 'linear-gradient(135deg,#0ea5e9,#6366f1)',  light: 'rgba(14,165,233,0.1)',  border: 'rgba(14,165,233,0.3)' },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: '5rem 1.5rem',
        background: isDark ? '#0a0a0f' : '#ffffff',
      }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <p style={{
            fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '0.15em',
            color: '#6366f1', marginBottom: 8, fontWeight: 600,
          }}>
            WHAT I'VE BUILT
          </p>
          <h2 style={{
            fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900,
            color: isDark ? '#fff' : '#111', marginBottom: 12,
            fontFamily: 'Inter, sans-serif',
          }}>
            Featured{' '}
            <span style={{
              background: 'linear-gradient(135deg,#6366f1,#a855f7)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Projects
            </span>
          </h2>
          <div style={{
            width: 56, height: 4, borderRadius: 9999, margin: '0 auto 12px',
            background: 'linear-gradient(90deg,#6366f1,#a855f7)',
          }} />
          <p style={{
            fontSize: '0.95rem', color: isDark ? '#9ca3af' : '#6b7280',
            maxWidth: 500, margin: '0 auto', fontFamily: 'Inter, sans-serif', lineHeight: 1.6,
          }}>
            Real-world projects that showcase my skills in building practical applications.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {projects.map((project, index) => {
            const grad = gradients[index % gradients.length];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -4 }}
                style={{
                  borderRadius: 24,
                  overflow: 'hidden',
                  background: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e5e7eb',
                  transition: 'box-shadow 0.3s, border-color 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = `0 20px 60px ${grad.light}`;
                  e.currentTarget.style.borderColor = grad.border;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
                }}
              >
                {/* Top accent bar */}
                <div style={{ height: 4, background: grad.bg }} />

                <div style={{ padding: '2rem' }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr',
                    gap: '1.5rem',
                    alignItems: 'start',
                  }}>
                    {/* Icon */}
                    <div style={{
                      width: 60, height: 60, borderRadius: 16,
                      background: grad.bg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 28, flexShrink: 0,
                      boxShadow: `0 8px 24px ${grad.light}`,
                    }}>
                      {project.icon}
                    </div>

                    {/* Content */}
                    <div>
                      {/* Title row */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                        <div>
                          <span style={{
                            fontSize: '0.7rem', fontFamily: 'monospace', fontWeight: 600,
                            color: '#6366f1', letterSpacing: '0.1em',
                          }}>
                            PROJECT {String(project.id).padStart(2, '0')}
                          </span>
                          <h3 style={{
                            fontSize: 'clamp(1.1rem,2.5vw,1.35rem)', fontWeight: 800,
                            color: isDark ? '#fff' : '#111',
                            fontFamily: 'Inter, sans-serif', lineHeight: 1.3,
                          }}>
                            {project.title}
                          </h3>
                        </div>

                        {/* Action buttons */}
                        <div style={{ display: 'flex', gap: 8 }}>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              padding: '8px 16px', borderRadius: 10, textDecoration: 'none',
                              background: isDark ? 'rgba(255,255,255,0.06)' : '#f3f4f6',
                              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e7eb',
                              color: isDark ? '#d1d5db' : '#374151',
                              fontSize: '0.8rem', fontWeight: 600, fontFamily: 'Inter, sans-serif',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = grad.bg;
                              e.currentTarget.style.color = '#fff';
                              e.currentTarget.style.borderColor = 'transparent';
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : '#f3f4f6';
                              e.currentTarget.style.color = isDark ? '#d1d5db' : '#374151';
                              e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb';
                            }}
                          >
                            <FiGithub size={14} /> Code
                          </a>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '8px 16px', borderRadius: 10, textDecoration: 'none',
                                background: grad.bg, color: '#fff',
                                fontSize: '0.8rem', fontWeight: 600, fontFamily: 'Inter, sans-serif',
                              }}
                            >
                              <FiExternalLink size={14} /> Live
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <p style={{
                        fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem',
                        color: isDark ? '#9ca3af' : '#6b7280', fontFamily: 'Inter, sans-serif',
                      }}>
                        {project.description}
                      </p>

                      {/* Two-column layout: highlights + tech */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                      }}>
                        {/* Highlights */}
                        <div>
                          <p style={{
                            fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em',
                            color: isDark ? '#4b5563' : '#9ca3af', marginBottom: 8,
                            fontFamily: 'Inter, sans-serif',
                          }}>
                            KEY FEATURES
                          </p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {project.highlights.map((h, i) => (
                              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                                <HiCheckCircle size={14} color="#6366f1" style={{ flexShrink: 0, marginTop: 2 }} />
                                <span style={{
                                  fontSize: '0.8rem', color: isDark ? '#9ca3af' : '#6b7280',
                                  fontFamily: 'Inter, sans-serif', lineHeight: 1.5,
                                }}>
                                  {h}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech stack */}
                        <div>
                          <p style={{
                            fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em',
                            color: isDark ? '#4b5563' : '#9ca3af', marginBottom: 8,
                            fontFamily: 'Inter, sans-serif',
                          }}>
                            TECH STACK
                          </p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                style={{
                                  padding: '4px 12px', borderRadius: 9999,
                                  fontSize: '0.78rem', fontWeight: 600,
                                  fontFamily: 'Inter, sans-serif',
                                  background: grad.light,
                                  border: `1px solid ${grad.border}`,
                                  color: isDark ? '#a5b4fc' : '#6366f1',
                                }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <p style={{
            fontSize: '0.875rem', color: isDark ? '#4b5563' : '#9ca3af',
            marginBottom: 12, fontFamily: 'Inter, sans-serif',
          }}>
            Want to see more?
          </p>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 24px', borderRadius: 12, textDecoration: 'none',
              background: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6',
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e7eb',
              color: isDark ? '#d1d5db' : '#374151',
              fontWeight: 600, fontSize: '0.875rem', fontFamily: 'Inter, sans-serif',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'linear-gradient(135deg,#6366f1,#a855f7)';
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.borderColor = 'transparent';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6';
              e.currentTarget.style.color = isDark ? '#d1d5db' : '#374151';
              e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : '#e5e7eb';
            }}
          >
            <FiGithub size={16} />
            View All Projects on GitHub
            <FiArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
