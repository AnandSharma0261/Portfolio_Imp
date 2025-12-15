'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SiVercel, SiHackerrank } from 'react-icons/si';

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'sharmaanand5213@gmail.com',
      href: 'mailto:sharmaanand5213@gmail.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 9897295975',
      href: 'tel:9897295975',
    },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: 'GitHub',
      href: 'https://github.com/AnandSharma0261',
      color: '#181717',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/anand-sharma-63b294213/',
      color: '#0A66C2',
    },
    {
      icon: SiVercel,
      label: 'Vercel',
      href: 'https://vercel.com/anandsharma0261s-projects',
      color: '#000000',
    },
    {
      icon: SiHackerrank,
      label: 'HackerRank',
      href: 'https://www.hackerrank.com/dashboard',
      color: '#00EA64',
    },
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">Get In Touch</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group mb-12"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-theme/20 to-blue-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
            <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700 hover:border-theme/50 transition-all duration-300">
              <p className="text-gray-400 text-lg text-center mb-8">
                I'm currently looking for new opportunities and my inbox is always open.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-theme/50 transition-all duration-300 group/item"
                  >
                    <div className="p-3 bg-theme/10 rounded-lg group-hover/item:bg-theme/20 transition-colors">
                      <info.icon className="text-2xl text-theme" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                      <p className="text-gray-100 font-medium group-hover/item:text-theme transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="text-center">
                <a
                  href="mailto:sharmaanand5213@gmail.com"
                  className="inline-block px-8 py-3 bg-transparent border-2 border-theme text-theme rounded-lg hover:bg-theme/10 transition-colors font-medium"
                >
                  Say Hello
                </a>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <p className="text-gray-400 mb-6">Find me on</p>
            <div className="flex justify-center gap-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 hover:border-theme/50 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="text-3xl text-gray-400 hover:text-theme transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
