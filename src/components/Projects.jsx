
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Arasan Electricals & Hardwares',
    description:
      'Developed backend APIs for an e-commerce platform, including product and category management, authentication, and shopping cart functionality.',
    technologies: ['Spring Boot', 'Java', 'MySQL', 'REST APIs'],
    liveUrl: 'https://arasanelectronics.netlify.app/',
    githubUrl: 'https://github.com/kanishamohan',
    image:
      'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Backend',
  },
  {
    title: 'Bus Reservation System',
    description:
      'Developed responsive interfaces for bus search and booking, with reusable UI components and navigation.',
    technologies: ['React.js', 'Material UI', 'React Router', 'REST API'],
    liveUrl: 'https://bus-travel-app.netlify.app/',
    githubUrl: 'https://github.com/kanishamohan',
    image:
      'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Frontend',
  },
  {
    title: 'MedNxt – Hospital Management System',
    description:
      'Built and refactored a hospital management frontend featuring a dashboard, patient registration, patient queue, doctor station, patient history, IPD and ward management, and an admin panel. Uses mock data; backend API integration is pending.',
    technologies: [
      'React.js',
      'TypeScript',
      'Material UI',
      'React Router',
      'Git',
      'GitHub',
    ],
    liveUrl: 'https://mednxt.netlify.app/',
    githubUrl: 'https://github.com/KanishaMohan/MedNxt-hms',
    image: 'https://vivalynlabs.com/images/homepage/emr-dashboard-card.webp',
    category: 'Frontend',
  },
  {
    title: 'Coming Soon',
    description:
      'Currently exploring modern technologies and building development skills.',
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
    <section id="projects" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-text sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mx-auto max-w-2xl text-muted">
            A collection of projects showcasing my skills in frontend
            development, backend APIs, and web application development.
          </p>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary" />
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-primary/50"
            >
              {/* Project image or placeholder */}
              <div className="relative h-44 overflow-hidden">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 via-surface to-secondary/10">
                    <Sparkles size={40} className="text-muted/40" />
                  </div>
                )}

                <div className="absolute left-3 top-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      project.comingSoon
                        ? 'bg-secondary/90 text-background'
                        : 'bg-primary/90 text-white'
                    }`}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project content */}
              <div className="p-4">
                <h3 className="mb-2 text-base font-semibold text-text transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {/* Technology tags */}
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-background px-2 py-0.5 text-xs font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project links */}
                {!project.comingSoon && (
                  <div className="flex flex-wrap gap-2">
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-primary/90"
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
                        className="flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-all hover:bg-border hover:text-text"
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
