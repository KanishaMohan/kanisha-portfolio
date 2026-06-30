import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Star } from 'lucide-react';

const achievements = [
  {
    title: 'Sports Secretary',
    description: 'Led sports activities and events, demonstrating leadership and organizational skills.',
    icon: Star,
    level: 'Leadership',
    color: 'primary',
  },
  {
    title: 'National Level Wrestling Participant',
    description: 'Represented at national level wrestling competitions, showcasing dedication and competitive spirit.',
    icon: Trophy,
    level: 'National',
    color: 'secondary',
  },
  {
    title: 'State Level Judo Winner',
    description: 'Won state-level judo championship, demonstrating exceptional martial arts skills.',
    icon: Medal,
    level: 'State',
    color: 'accent',
  },
  {
    title: 'University Level Judo Winner',
    description: 'Achieved first place in university judo competitions.',
    icon: Award,
    level: 'University',
    color: 'primary',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">Achievements</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Recognition and accomplishments beyond the classroom
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative group"
            >
              <div className="h-full bg-surface rounded-xl p-5 border border-border hover:border-primary/50 transition-all duration-300">
                {/* Level Badge */}
                <div className="absolute -top-2.5 right-4">
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      achievement.color === 'primary'
                        ? 'bg-primary/20 text-primary'
                        : achievement.color === 'secondary'
                        ? 'bg-secondary/20 text-secondary'
                        : 'bg-accent/20 text-accent'
                    }`}
                  >
                    {achievement.level}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-xl mb-3 ${
                    achievement.color === 'primary'
                      ? 'bg-primary/10 text-primary'
                      : achievement.color === 'secondary'
                      ? 'bg-secondary/10 text-secondary'
                      : 'bg-accent/10 text-accent'
                  } group-hover:scale-110 transition-transform`}
                >
                  <achievement.icon size={20} />
                </div>

                {/* Content */}
                <h3 className="text-base font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
