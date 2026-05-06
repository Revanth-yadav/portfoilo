import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiCalendar, HiCheckCircle } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { experience } from '../data/portfolioData';

/**
 * Experience – timeline-style section showing work/internship history.
 */
const Experience = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="experience"
      className={`section-padding ${isDark ? 'bg-dark-800' : 'bg-gray-50'}`}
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
            MY JOURNEY
          </p>
          <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Work <span className="gradient-text">Experience</span>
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

          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className={`absolute left-5 top-1 w-6 h-6 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg`}>
                <HiBriefcase size={12} className="text-white" />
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
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {exp.title}
                    </h3>
                    <p className={`font-semibold text-sm ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      isDark ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' : 'bg-primary-50 text-primary-600 border border-primary-200'
                    }`}>
                      <HiCalendar size={12} />
                      {exp.duration}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      isDark ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-green-50 text-green-600 border border-green-200'
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Points */}
                <ul className="space-y-2.5">
                  {exp.points.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <HiCheckCircle
                        size={16}
                        className={`flex-shrink-0 mt-0.5 ${isDark ? 'text-primary-400' : 'text-primary-500'}`}
                      />
                      <span className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {point}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
