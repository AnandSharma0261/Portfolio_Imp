'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiRedis,
  SiMysql,
  SiTailwindcss,
  SiBootstrap,
  SiMaterialdesign,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiFigma,
  SiJira,
  SiVercel,
  SiRedux,
  SiC,
  SiHtml5,
  SiCss3,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'C', icon: SiC, color: '#A8B9CC' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'Java', icon: FaJava, color: '#007396' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', icon: SiCss3, color: '#1572B6' },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React.js', icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
        { name: 'React Native', icon: SiReact, color: '#61DAFB' },
        { name: 'Express.js', icon: SiExpress, color: '#000000' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
        { name: 'Redux', icon: SiRedux, color: '#764ABC' },
        { name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4' },
        { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
        { name: 'Material UI', icon: SiMaterialdesign, color: '#007FFF' },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
        { name: 'Redis', icon: SiRedis, color: '#DC382D' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      ],
    },
    {
      title: 'Developer Tools',
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, color: '#181717' },
        { name: 'Docker', icon: SiDocker, color: '#2496ED' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
        { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
        { name: 'Jira', icon: SiJira, color: '#0052CC' },
        { name: 'Vercel', icon: SiVercel, color: '#000000' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">Technical Skills</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-theme/10 to-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
                <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-theme/50 transition-all duration-300">
                  <h3 className="text-xl font-bold text-theme mb-6">{category.title}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.3,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        whileHover={{ scale: 1.1, y: -5 }}
                        className="flex flex-col items-center gap-2 p-3 bg-slate-900/50 rounded-lg border border-slate-700 hover:border-theme/50 transition-all duration-300 cursor-pointer"
                      >
                        <skill.icon
                          className="text-4xl"
                          style={{ color: skill.color }}
                        />
                        <span className="text-sm text-gray-400 text-center">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
