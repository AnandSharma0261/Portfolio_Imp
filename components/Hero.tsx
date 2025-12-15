'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SiVercel, SiHackerrank } from 'react-icons/si';

export default function Hero() {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/AnandSharma0261', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/anand-sharma-63b294213/', label: 'LinkedIn' },
    { icon: SiVercel, href: 'https://vercel.com/anandsharma0261s-projects', label: 'Vercel' },
    { icon: SiHackerrank, href: 'https://www.hackerrank.com/dashboard', label: 'HackerRank' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-theme text-lg mb-4"
            >
              Hi, my name is
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold text-gray-100 mb-4"
            >
              Anand Sharma
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-400 mb-6"
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-lg max-w-2xl mx-auto mb-8"
            >
              I build exceptional digital experiences. Currently focused on creating innovative
              e-commerce platforms and scalable web applications using modern technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-4 mb-8 flex-wrap"
            >
              <a
                href="mailto:sharmaanand5213@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-theme transition-colors"
              >
                <FaEnvelope /> sharmaanand5213@gmail.com
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="tel:9897295975"
                className="flex items-center gap-2 text-gray-300 hover:text-theme transition-colors"
              >
                <FaPhone /> 9897295975
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex justify-center gap-6 mb-12"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.2, color: '#64ffda' }}
                  className="text-gray-400 text-3xl hover:text-theme transition-colors"
                  aria-label={link.label}
                >
                  <link.icon />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="https://www.linkedin.com/in/anand-sharma-63b294213/overlay/1764570523810/single-media-viewer/?profileId=ACoAADX3_48BR3u64xwJFrMEybuhnbaz6So67pw"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-theme text-slate-900 rounded-lg hover:bg-cyan-500 transition-colors font-medium"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-transparent border-2 border-theme text-theme rounded-lg hover:bg-theme/10 transition-colors font-medium"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 bg-transparent border-2 border-theme text-theme rounded-lg hover:bg-theme/10 transition-colors font-medium"
              >
                View My Work
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-theme"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
