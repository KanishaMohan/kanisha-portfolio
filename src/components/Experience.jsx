import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: 'LM Tech',
    role: 'Web Development Intern',
    duration: '2024',
    location: 'India',
    type: 'Internship',
    description: 'Contributed to web development projects, gaining hands-on experience with modern frontend technologies and collaborative development workflows.',
  },
  {
    company: 'Thinktime Technologies',
    role: 'Software Testing Intern',
    duration: '2025',
    location: 'India',
    type: 'Internship',
    description: 'Performed manual software testing, identified and documented bugs, and collaborated with development teams to ensure product quality.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-surface/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">Experience</h2>
          <p className="text-muted max-w-2xl mx-auto">
            My professional journey in software development and testing
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative mb-8 last:mb-0 ${
                index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 top-8 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background hidden md:block" />

              {/* Content Card */}
              <div className="bg-surface rounded-xl p-5 border border-border hover:border-primary/40 transition-all ml-8 md:ml-0">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-text">{exp.company}</h3>
                      <p className="text-primary text-sm font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full hidden sm:block">
                    {exp.type}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p className="text-muted text-sm leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
