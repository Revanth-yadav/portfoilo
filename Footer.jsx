import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, navLinks } from '../data/portfolioData';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Footer – copyright, nav links, social icons, and back-to-top button.
 */
const Footer = () => {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <footer className={`relative ${isDark ? 'bg-dark-900 border-t border-white/5' : 'bg-white border-t border-gray-200'}`}>
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                <span className="text-xs font-bold text-white font-mono">RK</span>
              </div>
              <span className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Revanth<span className="gradient-text">.</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              Aspiring Software Engineer passionate about Java, DSA, and building impactful backend systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.to}
                  onClick={() => scrollTo(link.to)}
                  className={`text-sm cursor-pointer transition-colors duration-200 py-1 text-left bg-transparent border-none ${
                    isDark ? 'text-gray-500 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2.5 rounded-xl transition-all duration-200 ${
                    isDark
                      ? 'bg-white/5 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 border border-white/5'
                      : 'bg-gray-100 hover:bg-primary-50 text-gray-600 hover:text-primary-600 border border-gray-200'
                  }`}
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-gray-500 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'
              }`}
            >
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t ${
          isDark ? 'border-white/5' : 'border-gray-200'
        }`}>
          <p className={`text-sm flex items-center gap-1.5 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            © {year} Kuramadi Revanth Kumar. Made with
            <FiHeart size={13} className="text-red-400 fill-red-400" />
            in India.
          </p>

          {/* Back to top */}
          <button
            onClick={() => scrollTo('hero')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <motion.div
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className={`flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-all duration-200 ${
                isDark
                  ? 'bg-white/5 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 border border-white/5'
                  : 'bg-gray-100 hover:bg-primary-50 text-gray-600 hover:text-primary-600 border border-gray-200'
              }`}
            >
              <FiArrowUp size={14} />
              Back to top
            </motion.div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
