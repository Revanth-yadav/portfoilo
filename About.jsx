import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMapPin, FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiCode, HiDatabase, HiLightningBolt } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';
/**
 * About – personal summary section with profile card and highlights.
 */
const About = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: HiCode,
      title: 'Java & DSA',
      desc: 'Strong foundation in Java programming and Data Structures & Algorithms.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: HiDatabase,
      title: 'Backend Systems',
      desc: 'Passionate about building efficient, scalable backend architectures.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: HiLightningBolt,
      title: 'Problem Solver',
      desc: 'Love tackling complex algorithmic challenges and optimizing solutions.',
      color: 'from-orange-500 to-yellow-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      id="about"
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
            GET TO KNOW ME
          </p>
          <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left – Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <div className={`relative w-full max-w-sm rounded-3xl p-8 ${
              isDark ? 'glass border border-white/10' : 'glass-light border border-gray-200 shadow-xl'
            }`}>
              {/* Avatar */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-2xl glow border-2 border-primary-500/30">
                    <img
                      src="/profile.jpg"
                      alt="Kuramadi Revanth Kumar"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to initials if image not found
                        e.target.style.display = 'none';
                        e.target.parentElement.classList.add('bg-gradient-to-br', 'from-primary-500', 'to-purple-600', 'flex', 'items-center', 'justify-center');
                        e.target.parentElement.innerHTML = '<span class="text-4xl font-black text-white">RK</span>';
                      }}
                    />
                  </div>
                  {/* Online indicator */}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-dark-800 animate-pulse" />
                </div>
              </div>

              {/* Name & Role */}
              <div className="text-center mb-6">
                <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {personalInfo.shortName}
                </h3>
                <p className={`text-sm font-medium ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                  {personalInfo.role}
                </p>
              </div>

              {/* Divider */}
              <div className={`h-px mb-6 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} />

              {/* Contact Info */}
              <div className="space-y-3">
                {[
                  { icon: FiMapPin, text: personalInfo.location },
                  { icon: FiMail, text: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: FiPhone, text: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                ].map(({ icon: Icon, text, href }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isDark ? 'bg-primary-500/10' : 'bg-primary-50'}`}>
                      <Icon size={14} className={isDark ? 'text-primary-400' : 'text-primary-600'} />
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className={`text-sm hover:text-primary-400 transition-colors ${
                          isDark ? 'text-gray-300' : 'text-gray-600'
                        }`}
                      >
                        {text}
                      </a>
                    ) : (
                      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{text}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isDark
                      ? 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
                  }`}
                >
                  <FiGithub size={16} /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-primary-500 to-purple-600 text-white hover:opacity-90 transition-opacity"
                >
                  <FiLinkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right – Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.h3
              variants={itemVariants}
              className={`text-2xl sm:text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}
            >
              Motivated Developer &{' '}
              <span className="gradient-text">Lifelong Learner</span>
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className={`text-base leading-relaxed mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              {personalInfo.about}
            </motion.p>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 mb-8">
              {[
                { value: '8.73', label: 'CGPA', suffix: '' },
                { value: '2+', label: 'Projects', suffix: '' },
                { value: '5+', label: 'Certifications', suffix: '' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className={`text-center p-4 rounded-2xl ${
                    isDark ? 'glass border border-white/5' : 'bg-white border border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="text-2xl font-black gradient-text">{value}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{label}</div>
                </div>
              ))}
            </motion.div>

            {/* Highlight Cards */}
            <motion.div variants={itemVariants} className="space-y-3">
              {highlights.map(({ icon: Icon, title, desc, color }) => (
                <motion.div
                  key={title}
                  whileHover={{ x: 6 }}
                  className={`flex items-start gap-4 p-4 rounded-2xl transition-all duration-200 ${
                    isDark
                      ? 'glass border border-white/5 hover:border-primary-500/20'
                      : 'bg-white border border-gray-200 hover:border-primary-300 shadow-sm'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${color} flex-shrink-0`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm mb-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {title}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
