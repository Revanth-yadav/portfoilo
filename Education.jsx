import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiAcademicCap, HiCalendar, HiStar } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { education } from '../data/portfolioData';

/**
 * Education – vertical timeline with animated entry cards.
 */
const Education = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="education"
      className={`section-padding ${isDark ? 'bg-dark-900' : 'bg-white'}`}
      ref={ref}
    >
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className={`text-sm font-mono font-medium mb-2 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            ACADEMIC BACKGROUND
          </p>
          <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${isDark ? 'bg-white/5' : 'bg-gray-200'}`} />
          <motion.div
            className="absolute left-8 top-0 w-0.5 timeline-line"
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />

          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-20 pb-10 last:pb-0"
            >
              {/* Timeline dot */}
              <div className={`absolute left-5 top-1 w-6 h-6 rounded-full bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg`}>
                <HiAcademicCap size={12} className="text-white" />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -4 }}
                className={`p-6 rounded-2xl transition-all duration-300 ${
                  isDark
                    ? 'glass border border-white/8 hover:border-primary-500/20'
                    : 'bg-white border border-gray-200 hover:border-primary-300 shadow-sm hover:shadow-lg'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  {/* Left content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{edu.icon}</span>
                      {edu.current && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          isDark
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : 'bg-green-50 text-green-600 border border-green-200'
                        }`}>
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className={`text-base font-bold mb-1 leading-snug ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {edu.degree}
                    </h3>
                    <p className={`text-sm font-medium mb-2 ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <HiCalendar size={13} className={isDark ? 'text-gray-500' : 'text-gray-400'} />
                      <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        {edu.duration}
                      </span>
                    </div>
                  </div>

                  {/* Score badge */}
                  <div className={`flex flex-col items-center justify-center px-4 py-3 rounded-xl bg-gradient-to-br ${edu.color} shadow-lg min-w-[80px]`}>
                    <HiStar size={14} className="text-white/80 mb-1" />
                    <span className="text-white font-black text-lg leading-none">{edu.score.split(' ')[0]}</span>
                    {edu.score.includes(' ') && (
                      <span className="text-white/70 text-xs mt-0.5">{edu.score.split(' ').slice(1).join(' ')}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
