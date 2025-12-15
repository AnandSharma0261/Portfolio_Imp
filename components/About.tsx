'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">About Me</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-gray-400 text-lg"
            >
              <p>
                Hello! I'm Anand, a passionate Full Stack Developer with expertise in building
                modern web applications. I recently graduated with a Bachelor of Technology in
                Computer Science from <span className="text-theme">Dr. A.P.J Abdul Kalam Technical University</span> with
                a CGPA of <span className="text-theme">7.52</span>.
              </p>
              <p>
                Currently working as a Full Stack Developer at <span className="text-theme">Team Pumpkin</span>,
                where I've built a comprehensive e-commerce platform using Next.js and Node.js, serving
                thousands of users with scalable backend APIs and optimized performance.
              </p>
              <p>
                Previously, I worked as a Software Engineer at <span className="text-theme">Agbe Technology</span>,
                where I integrated payment gateways, optimized page load performance by 18%, and built
                efficient modules using React and Express.js.
              </p>
              <p>
                I'm passionate about creating exceptional user experiences and writing clean, maintainable code.
                I'm a <span className="text-theme">5⭐ Java & C problem solver on HackerRank</span> and have
                achieved <span className="text-theme">1st Rank in IIMT Infinity 2K21</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-theme to-blue-500 rounded-lg opacity-25 group-hover:opacity-50 blur transition-all duration-300"></div>
                <div className="relative bg-slate-800 rounded-lg p-8 border border-theme/20">
                  <h3 className="text-2xl font-bold text-gray-100 mb-4">Quick Facts</h3>
                  <ul className="space-y-3 text-gray-400">
                    <li className="flex items-center gap-3">
                      <span className="text-theme">▹</span>
                      <span>CGPA: 7.52/10</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-theme">▹</span>
                      <span>5⭐ Java & C on HackerRank</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-theme">▹</span>
                      <span>450+ DSA Problems Solved</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-theme">▹</span>
                      <span>1st Rank IIMT Infinity 2K21</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-theme">▹</span>
                      <span>AIR 1500 in CodeKaze</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
