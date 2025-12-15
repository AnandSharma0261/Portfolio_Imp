'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: 'Full Stack Developer',
      company: 'Team Pumpkin',
      type: 'Full-time',
      period: 'Oct 2025 - Present',
      duration: '3 mos',
      location: 'Gurugram, Haryana, India · Remote',
      skills: 'React.js, Next.js and +3 skills',
      description: [
        'Built and maintained DavaIndia full e-commerce platform using Next.js (App Router) and Node.js, including product listing, cart/checkout, authentication, and payments.',
        'Developed scalable backend APIs with Express + MongoDB, improving data flow, performance, and real-time inventory updates.',
        'Delivered GMMCO (CK Birla Group) web platform using React.js, focusing on reusable UI, API integration, and performance optimization.',
      ],
    },
    {
      title: 'Software Developer',
      company: 'Agbe India',
      type: 'Full-time',
      period: 'Nov 2024 - Sep 2025',
      duration: '11 mos',
      location: 'Gurugram, Haryana, India · Hybrid',
      skills: 'React.js, Angular and +4 skills',
      description: [
        'Integrated Razorpay Payment Gateway into a production e-commerce platform serving 10,000+ monthly users, increasing payment success rate and reducing cart abandonment by 23%.',
        'Improved page load performance by 18% using React code splitting, lazy loading, and image optimization techniques.',
        'Designed Wishlist and Order Tracking modules in React + Redux, and optimized Express.js APIs with indexed MongoDB queries and Redis caching to achieve <200ms response time and improved user retention.',
      ],
    },
    {
      title: 'Software Developer Trainee',
      company: 'Agbe India',
      type: 'Full-time',
      period: 'Jul 2024 - Nov 2024',
      duration: '5 mos',
      location: 'Gurugram, Haryana, India · On-site',
      skills: 'React.js, Angular and +4 skills',
      description: [
        'Completed comprehensive training in full-stack web development.',
        'Worked on real-world projects using React.js and Node.js.',
        'Learned industry best practices for code quality and performance optimization.',
      ],
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Agnisys, Inc.',
      type: 'Internship',
      period: 'Feb 2024 - Jun 2024',
      duration: '5 mos',
      location: 'Noida, Uttar Pradesh, India · Remote',
      skills: 'React.js, Redux and +3 skills',
      description: [
        'Developed responsive user interfaces using React.js and Redux.',
        'Collaborated with design team to implement pixel-perfect UI components.',
        'Participated in code reviews and daily stand-up meetings.',
      ],
    },
    {
      title: 'Subject Matter Expert',
      company: 'Chegg Inc.',
      type: 'Freelance',
      period: 'Jul 2023 - Feb 2024',
      duration: '8 mos',
      location: 'Greater Noida · Remote',
      skills: 'Programming Languages, Problem Solving and +1 skill',
      description: [
        'Provided expert solutions for programming and computer science questions.',
        'Helped students understand complex algorithms and data structures.',
        'Maintained high accuracy and quality ratings.',
      ],
    },
    {
      title: 'Web Development Intern',
      company: 'incapp',
      type: 'Internship',
      period: 'Nov 2022 - Dec 2022',
      duration: '2 mos',
      location: 'Greater Noida · On-site',
      skills: 'HTML5, Cascading Style Sheets (CSS) and +4 skills',
      description: [
        'Built responsive web pages using HTML, CSS, and JavaScript.',
        'Learned fundamentals of web development and version control with Git.',
        'Collaborated with team members on small projects.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">Experience</h2>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-theme to-transparent"></div>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-theme via-blue-500 to-transparent"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-6 top-6 w-4 h-4 bg-theme rounded-full border-4 border-slate-900"></div>

                  <div className="md:ml-20">
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-gradient-to-r from-theme/20 to-blue-500/20 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
                      <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-theme/50 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-100 mb-1">
                              {exp.title}
                            </h3>
                            <p className="text-theme text-lg font-medium">{exp.company} · {exp.type}</p>
                          </div>
                        </div>

                        <div className="text-gray-400 text-sm mb-2">
                          {exp.period}
                        </div>

                        <div className="text-gray-400 text-sm mb-4">
                          {exp.location}
                        </div>

                        <ul className="space-y-3 mb-4">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-400">
                              <span className="text-theme mt-1 flex-shrink-0">▹</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span className="text-theme">◆</span>
                          <span>{exp.skills}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
