import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Arasan Electricals & Hardwares',
    description: 'Developed backend APIs for an e-commerce platform including products, categories, authentication, and shopping cart management.',
    technologies: ['Spring Boot', 'Java', 'MySQL', 'REST APIs'],
    liveUrl: 'https://arasanelectronics.netlify.app/',
    githubUrl: 'https://github.com/kanishamohan',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Backend',
  },
  {
    title: 'Bus Reservation System',
    description: 'Developed responsive interfaces for bus search, booking, and user authentication with modern UI components.',
    technologies: ['React.js', 'Material UI', 'React Router', 'REST API'],
    liveUrl: 'https://bus-travel-app.netlify.app/',
    githubUrl: 'https://github.com/kanishamohan',
    image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Frontend',
  },
  {
    title: 'UI/UX Prototyping',
    description: 'Designed responsive e-commerce and car rental interfaces with modern design systems and interactive prototypes.',
    technologies: ['Figma', 'Framer'],
    liveUrl: '#',
    githubUrl: '#',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Design',
  },
  {
    title: 'Coming Soon',
    description: 'Currently building new projects and exploring modern technologies.',
    technologies: ['React.js', 'TypeScript', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#',
    image: null,
    category: 'In Progress',
    comingSoon: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">Featured Projects</h2>
          <p className="text-muted max-w-2xl mx-auto">
            A collection of projects showcasing my skills in full-stack development, responsive design, and UI/UX.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-surface rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Project Image or Placeholder */}
              <div className="relative h-44 overflow-hidden">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center">
                    <Sparkles size={40} className="text-muted/40" />
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                    project.comingSoon
                      ? 'bg-secondary/90 text-background'
                      : 'bg-primary/90 text-white'
                  }`}>
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4">
                <h3 className="text-base font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm mb-3 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-medium bg-background text-muted rounded border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                {!project.comingSoon && (
                  <div className="flex gap-2">
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-white rounded-md transition-all"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-background hover:bg-border text-muted hover:text-text rounded-md border border-border transition-all"
                      >
                        <FaGithub size={14} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
