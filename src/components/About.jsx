import { motion } from 'framer-motion';
import { Code2,GraduationCap, Palette, Server, TestTube } from 'lucide-react';


const highlights = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'React.js, JavaScript, HTML, CSS, Tailwind CSS',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Java, Spring Boot, REST APIs',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Figma, Framer, Responsive Design',
  },
  {
    icon: TestTube,
    title: 'Software Testing',
    description: 'Manual Testing, Bug Tracking',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted text-base sm:text-lg leading-relaxed mb-5">
              I'm a <span className="text-text font-medium">Software Developer</span> with hands-on experience
              in building modern web applications. I specialize in creating responsive, user-friendly
              interfaces with React.js and developing robust backend systems using Java and Spring Boot.
            </p>
            <p className="text-muted text-base sm:text-lg leading-relaxed mb-5">
              My journey in tech has been diverse - from developing REST APIs for e-commerce platforms
              to designing intuitive UI/UX prototypes in Figma. I believe in writing clean,
              maintainable code and creating interfaces that users love.
            </p>
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              Beyond coding, I'm a <span className="text-text font-medium">national level athlete</span> with
              achievements in wrestling and judo. The discipline and perseverance I've developed through sports
              directly translates to my approach in software development - staying focused, overcoming challenges,
              and continuously improving.
            </p>
          </motion.div>

         {/* Skills + Education */}
<motion.div
  initial={{ opacity: 0, x: 30 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
  className="space-y-8"
>
  {/* Skills Grid */}
  <div className="grid sm:grid-cols-2 gap-4">
    {highlights.map((item, index) => (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className="p-4 bg-surface rounded-xl border border-border hover:border-primary/40 transition-all group"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
            <item.icon size={18} />
          </div>

          <div>
            <h3 className="text-text font-semibold mb-1 text-sm">
              {item.title}
            </h3>

            <p className="text-muted text-xs">
              {item.description}
            </p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>

  {/* Education Card */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className="p-5 rounded-xl border border-primary/20 bg-primary/5"
  >
    <h3 className="text-text font-semibold mb-2 flex items-center gap-2">
      🎓 Education
    </h3>

    <p className="text-text text-sm font-medium">
      B.Sc. Computer Science
    </p>

    <p className="text-muted text-sm">
      Government Arts College for Women, Salem - 8
    </p>

    <p className="text-muted text-sm mt-1">
      2022 – 2025 • 70%
    </p>
  </motion.div>
</motion.div>
        </div>
      </div>
    </section>
  );
}
