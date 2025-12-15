'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'DavaIndia - Medicine E-commerce Platform',
      description: 'Built the complete frontend in Next.js (App Router) with SSR/ISR, delivering 30-40% faster loading, smoother navigation, and secure JWT + HttpOnly Cookie-based role-based authentication. Optimized API performance with MongoDB indexing, Redis caching, and Axios-based API integration, reducing load times to under 200ms.',
      tech: ['Next.js', 'Tailwind CSS', 'MongoDB', 'Node.js', 'Express.js'],
      github: '#',
      live: 'https://www.davaindia.com/',
      featured: true,
    },
    {
      title: 'TVS 3-Wheeler – Sales After Service Web Application',
      description: 'Built a full-fledged Sales After Service platform for 5000+ field executives with real-time booking status, role-based authentication, and interactive performance charts using ApexCharts & Chart.js, improving operational accuracy by 35%. Implemented advanced medicine search & filters, built scalable Node.js + Express APIs with <150ms MongoDB responses.',
      tech: ['React.js', 'Tailwind CSS', 'MongoDB', 'Node.js', 'Express.js'],
      github: '#',
      live: '#',
      featured: true,
    },
    {
      title: 'Grest E-Commerce Web Application',
      description: 'Developed a feature-rich e-commerce platform with secure Razorpay payments, JWT role-based access, and real-time order tracking, serving 1,000+ daily users. Boosted performance by 33% through Redux optimization, lazy loading, and MongoDB aggregation, while ensuring a mobile-first responsive UI.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Material UI', 'Axios', 'Razorpay'],
      github: '#',
      live: 'https://grest.in/',
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">Featured Projects</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-theme/10 to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>

                <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-slate-700 hover:border-theme/50 transition-all duration-300">
                  <div className="p-8">
                    {project.featured && (
                      <span className="inline-block px-3 py-1 text-xs font-medium text-theme bg-theme/10 rounded-full mb-4">
                        Featured Project
                      </span>
                    )}

                    <h3 className="text-2xl font-bold text-gray-100 mb-4 group-hover:text-theme transition-colors">
                      {project.title}
                    </h3>

                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-theme/5 to-blue-500/5 rounded-lg"></div>
                      <p className="relative text-gray-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-sm text-theme bg-theme/10 rounded-full border border-theme/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-theme transition-colors"
                      >
                        <FaGithub className="text-xl" />
                        <span>Code</span>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-400 hover:text-theme transition-colors"
                      >
                        <FaExternalLinkAlt className="text-lg" />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-12"
          >
            <a
              href="https://github.com/AnandSharma0261"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-transparent border-2 border-theme text-theme rounded-lg hover:bg-theme/10 transition-colors font-medium"
            >
              View More on GitHub
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
