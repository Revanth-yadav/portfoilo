import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiShieldCheck } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { certifications } from '../data/portfolioData';

/**
 * Certifications – badge-style cards with shine hover effect.
 */
const Certifications = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="certifications"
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
            CREDENTIALS
          </p>
          <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            My <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full mx-auto mb-4" />
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Professional certifications and achievements that validate my skills and knowledge.
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`relative badge-shine rounded-2xl p-5 transition-all duration-300 cursor-default ${
                isDark
                  ? 'glass border border-white/8 hover:border-primary-500/30'
                  : 'bg-white border border-gray-200 hover:border-primary-300 shadow-sm hover:shadow-lg'
              }`}
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${cert.color}`} />

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-xl shadow-lg flex-shrink-0`}>
                  {cert.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className={`font-bold text-sm leading-tight mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {cert.title}
                  </h3>
                  <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <HiShieldCheck size={12} className={isDark ? 'text-green-400' : 'text-green-500'} />
                    <span className={`text-xs font-medium ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                      Verified · {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className={`text-center text-sm mt-10 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}
        >
          Continuously learning and adding new certifications to stay current with industry trends.
        </motion.p>
      </div>
    </section>
  );
};

export default Certifications;
