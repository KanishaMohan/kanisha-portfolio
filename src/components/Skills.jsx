import { motion } from 'framer-motion';
import { DiIntellij } from 'react-icons/di';
import { FaReact, FaHtml5, FaCss3Alt, FaJava, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiSpringboot, SiMysql, SiPostman, SiVscodium, SiFramer } from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: FaReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'REST APIs', icon: null, color: '#FF5E5B' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#FAFAFA' },
      { name: 'VS Code', icon: SiVscodium, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
      { name: 'Framer', icon: SiFramer, color: '#0055FF' },
      { name: 'IntelliJ IDEA', icon: DiIntellij, color: '#f22727' }
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">Skills & Technologies</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Technologies and tools I use to build modern web applications
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="bg-surface rounded-xl p-5 border border-border hover:border-primary/40 transition-all"
            >
              <h3 className="text-sm font-semibold text-text mb-4 uppercase tracking-wide">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 px-2.5 py-1.5 bg-background rounded-lg border border-border hover:border-muted/40 transition-all cursor-default group"
                  >
                    {skill.icon && (
                      <skill.icon
                        size={16}
                        style={{ color: skill.color }}
                        className="transition-transform group-hover:scale-110"
                      />
                    )}
                    <span className="text-xs text-muted group-hover:text-text transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
