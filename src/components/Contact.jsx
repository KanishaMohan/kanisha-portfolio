import { motion } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const contactMethods = [
  {
    title: 'GitHub',
    description: 'View my projects',
    icon: FaGithub,
    href: 'https://github.com/kanishamohan',
    color: '#FAFAFA',
  },
  {
    title: 'LinkedIn',
    description: 'Connect professionally',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/kanisha-mohan-2b179737a/',
    color: '#0A66C2',
  },
  {
    title: 'Email',
    description: 'kanishacs894@gmail.com',
    icon: Mail,
    // href: 'mailto:kanishacs894@gmail.com',
    color: '#FF5E5B',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">Get In Touch</h2>
          <p className="text-muted max-w-2xl mx-auto">
            I'm currently open to new opportunities. Whether you have a project in mind or just want to connect, feel free to reach out.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-surface rounded-xl p-5 border border-border hover:border-primary/50 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-3 bg-background group-hover:scale-110 transition-transform">
                <method.icon size={24} style={{ color: method.color }} />
              </div>
              <h3 className="text-base font-semibold text-text mb-1 group-hover:text-primary transition-colors">
                {method.title}
              </h3>
              <p className="text-muted text-sm">{method.description}</p>
            </motion.a>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 bg-surface rounded-xl border border-border">
            <div className="text-center sm:text-left">
              <h3 className="text-base font-semibold text-text mb-1">Looking for my resume?</h3>
              <p className="text-muted text-sm">Download for a complete overview of my skills and experience.</p>
            </div>
            <a
              href="/Kanisha_Resume(1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-all"
            >
              <FileText size={18} />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
