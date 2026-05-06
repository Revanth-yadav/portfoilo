import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiCode, HiGlobe, HiChip, HiCog } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { skills } from '../data/portfolioData';

const iconMap = {
  code:  HiCode,
  web:   HiGlobe,
  core:  HiChip,
  tools: HiCog,
};

/**
 * Skills – clean tag/pill based layout, no percentage bars.
 */
const Skills = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
    }),
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1, scale: 1,
      transition: { duration: 0.3, delay: i * 0.05 },
    }),
  };

  // Gradient colors per category
  const gradients = [
    { from: '#6366f1', to: '#818cf8' },
    { from: '#a855f7', to: '#c084fc' },
    { from: '#10b981', to: '#34d399' },
    { from: '#f59e0b', to: '#fbbf24' },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: '5rem 1.5rem',
        background: isDark ? '#0a0a0f' : '#ffffff',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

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
            WHAT I KNOW
          </p>
          <h2 style={{
            fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900,
            color: isDark ? '#fff' : '#111', marginBottom: 12,
            fontFamily: 'Inter, sans-serif',
          }}>
            My{' '}
            <span style={{
              background: 'linear-gradient(135deg,#6366f1,#a855f7)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              Skills
            </span>
          </h2>
          <div style={{
            width: 56, height: 4, borderRadius: 9999, margin: '0 auto',
            background: 'linear-gradient(90deg,#6366f1,#a855f7)',
          }} />
        </motion.div>

        {/* Skill Category Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon] || HiCode;
            const grad = gradients[i % gradients.length];
            return (
              <motion.div
                key={group.category}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  borderRadius: 20,
                  padding: '1.75rem',
                  background: isDark ? 'rgba(255,255,255,0.04)' : '#f9fafb',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e5e7eb',
                  cursor: 'default',
                  transition: 'box-shadow 0.3s',
                }}
              >
                {/* Category header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `linear-gradient(135deg, ${grad.from}, ${grad.to})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: `0 4px 15px ${grad.from}40`,
                  }}>
                    <Icon size={20} color="#fff" />
                  </div>
                  <h3 style={{
                    fontWeight: 700, fontSize: '0.95rem',
                    color: isDark ? '#fff' : '#111',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {group.category}
                  </h3>
                </div>

                {/* Skill tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {group.items.map((skill, j) => (
                    <motion.span
                      key={skill.name}
                      custom={j}
                      variants={tagVariants}
                      initial="hidden"
                      animate={isInView ? 'visible' : 'hidden'}
                      whileHover={{ scale: 1.08 }}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 9999,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        fontFamily: 'Inter, sans-serif',
                        background: isDark
                          ? `linear-gradient(135deg, ${grad.from}20, ${grad.to}15)`
                          : `linear-gradient(135deg, ${grad.from}15, ${grad.to}10)`,
                        border: `1px solid ${grad.from}40`,
                        color: isDark ? grad.to : grad.from,
                        cursor: 'default',
                        transition: 'all 0.2s',
                      }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Extra tags row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: '2.5rem', textAlign: 'center' }}
        >
          <p style={{
            fontSize: '0.8rem', color: isDark ? '#4b5563' : '#9ca3af',
            marginBottom: 12, fontFamily: 'Inter, sans-serif',
          }}>
            Also familiar with
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {['OOP', 'DBMS', 'REST APIs', 'Agile', 'Problem Solving', 'Linux Basics', 'Data Science'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '5px 14px', borderRadius: 9999, fontSize: '0.78rem',
                  fontWeight: 500, fontFamily: 'Inter, sans-serif',
                  background: isDark ? 'rgba(255,255,255,0.04)' : '#f3f4f6',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e5e7eb',
                  color: isDark ? '#9ca3af' : '#6b7280',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
