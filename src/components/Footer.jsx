import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-xs font-mono text-muted border border-border px-1.5 py-0.5 rounded group-hover:border-primary group-hover:text-primary transition-colors">
              KM
            </span>
            <span className="text-sm font-medium text-text">Kanisha Mohan</span>
          </motion.a>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/kanishamohan"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface text-muted hover:text-text border border-border hover:border-muted/40 transition-all"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/kanisha-mohan-2b179737a/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface text-muted hover:text-text border border-border hover:border-muted/40 transition-all"
            >
              <FaLinkedin size={16} />
            </a>
          </div>

          {/* Copyright */}
<div className="text-center md:text-right">
  <p className="text-sm text-muted">
    Thanks for visiting my portfolio.

  </p>
  <p className="text-xs text-muted mt-1">
    © {currentYear} Kanisha Mohan. Let's build something amazing together.
  </p>
</div>
        </div>
      </div>
    </footer>
  );
}
