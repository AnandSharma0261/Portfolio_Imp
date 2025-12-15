'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendar, FaTrophy } from 'react-icons/fa';

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      icon: FaTrophy,
      title: '5⭐ Java & C on HackerRank',
      description: 'Solved 450+ DSA problems on LeetCode',
    },
    {
      icon: FaTrophy,
      title: '1st Rank in IIMT Infinity 2K21',
      description: 'Secured AIR 1500 in CodeKaze (1.5L+ participants)',
    },
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">Education & Achievements</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-theme/20 to-blue-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700 hover:border-theme/50 transition-all duration-300 h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-theme/10 rounded-lg">
                    <FaGraduationCap className="text-3xl text-theme" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-100 mb-2">
                      Bachelor of Technology in Computer Science
                    </h3>
                    <p className="text-theme font-medium mb-2">
                      Dr. A.P.J Abdul Kalam Technical University
                    </p>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <FaCalendar className="text-theme" />
                      <span>Sept 2020 – July 2024</span>
                    </div>
                    <div className="inline-block px-4 py-2 bg-theme/10 rounded-lg border border-theme/20">
                      <p className="text-theme font-bold text-lg">CGPA: 7.52/10</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Achievements Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700 hover:border-theme/50 transition-all duration-300 h-full">
                <h3 className="text-xl font-bold text-gray-100 mb-6">Key Achievements</h3>
                <div className="space-y-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="p-2 bg-theme/10 rounded-lg flex-shrink-0">
                        <achievement.icon className="text-2xl text-theme" />
                      </div>
                      <div>
                        <h4 className="text-gray-100 font-semibold mb-1">
                          {achievement.title}
                        </h4>
                        <p className="text-gray-400 text-sm">{achievement.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
