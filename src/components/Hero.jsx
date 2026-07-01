import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Layers, Zap, Palette, Globe, View } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const roles = [
  'Software Developer',
  'React.js Developer',
  'Spring Boot Developer',
  'UI/UX Designer',
];

const currentFocus = [
  { name: 'React.js', icon: Layers },
  { name: 'Spring Boot', icon: Zap },
  { name: 'UI/UX Design', icon: Palette },
  { name: 'REST APIs', icon: Globe },
];

function AnimatedRole({ roles }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
    >
      {roles[index]}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted text-sm font-medium mb-2 tracking-wide"
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-3"
            >
              Kanisha Mohan
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-xl sm:text-2xl font-semibold text-gradient">
                <AnimatedRole roles={roles} />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-muted text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-6"
            >
              Building modern web applications with clean code and intuitive interfaces.
              Passionate about creating solutions that make a difference.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <a
  href="/Kanisha_Resume(1).pdf"
  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-white font-medium rounded-lg transition-all"
>
  <View size={18} />
  <span>View Resume</span>
</a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface hover:bg-border text-text font-medium rounded-lg border border-border transition-all hover:border-muted/40"
              >
                View Projects
              </a>

              <a
                href="https://github.com/kanishamohan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface hover:bg-border text-text font-medium rounded-lg border border-border transition-all hover:border-muted/40"
              >
                <FaGithub size={18} />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side - Compact Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-surface border border-border rounded-xl p-5 glow-primary">
              {/* Status Badge */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-sm text-success font-medium">Available for Full-Time Opportunities</span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2.5 bg-background rounded-lg">
                  <div className="text-xl font-bold text-text mb-0.5">3</div>
                  <div className="text-xs text-muted">Projects</div>
                </div>
                <div className="text-center p-2.5 bg-background rounded-lg">
                  <div className="text-xl font-bold text-text mb-0.5">2</div>
                  <div className="text-xs text-muted">Internships</div>
                </div>
                <div className="text-center p-2.5 bg-background rounded-lg">
                  <div className="text-xl font-bold text-text mb-0.5">10+</div>
                  <div className="text-xs text-muted">Technologies</div>
                </div>
              </div>

              {/* National Level Badge */}
              <div className="flex items-center gap-2 p-2.5 bg-secondary/10 rounded-lg mb-4 border border-secondary/20">
                <span className="text-xs font-semibold text-secondary">National Level Athlete</span>
              </div>

              {/* Current Focus */}
              <div>
                <h3 className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">Current Focus</h3>
                <div className="grid grid-cols-2 gap-2">
                  {currentFocus.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2 p-2 bg-background rounded-lg"
                    >
                      <div className="w-6 h-6 flex items-center justify-center rounded bg-primary/10 text-primary">
                        <item.icon size={14} />
                      </div>
                      <span className="text-xs text-text">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
