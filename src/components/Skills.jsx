import { motion } from 'framer-motion'
import TiltCard from './TiltCard'
import TechIcon from './TechIcon'

const CATEGORIES = [
  {
    emoji: '💻',
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript'],
  },
  {
    emoji: '⚛️',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    emoji: '🔧',
    title: 'Backend',
    skills: ['Node.js', 'Express.js'],
  },
  {
    emoji: '🗄️',
    title: 'Databases',
    skills: ['MongoDB', 'Mongoose', 'Prisma ORM', 'PostgreSQL'],
  },
  {
    emoji: '🔐',
    title: 'Authentication',
    skills: ['Better Auth', 'NextAuth', 'Firebase Auth', 'Google OAuth', 'Custom JWT'],
  },
  {
    emoji: '☁️',
    title: 'Cloud & Deploy',
    skills: ['Vercel', 'Render', 'Cloudinary', 'ImageKit'],
  },
  {
    emoji: '💳',
    title: 'Payment',
    skills: ['SSLCommerz', 'Stripe'],
  },
  {
    emoji: '✉️',
    title: 'Email',
    skills: ['Brevo'],
  },
  {
    emoji: '🛠️',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Docker (basics)', 'REST APIs'],
  },
  {
    emoji: '🏗️',
    title: 'Exploring',
    skills: ['NestJS', 'System Design', 'DevOps'],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Skills() {
  return (
    <section
      className="section"
      id="skills"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p variants={fadeUp} className="section-label">Technical Skills</motion.p>

        <motion.h2 variants={fadeUp} style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: 10,
          letterSpacing: '-0.02em',
        }}>
          What I work with 🛠️
        </motion.h2>

        <motion.p variants={fadeUp} style={{
          color: 'var(--muted)',
          marginBottom: 52,
          fontSize: '1rem',
        }}>
          Tools and technologies across the full stack.
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))',
          gap: 14,
          alignItems: 'start',
        }}>
          {CATEGORIES.map(({ emoji, title, skills }) => (
            <TiltCard
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              style={{ padding: '22px 22px' }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 14,
              }}>
                <span style={{ fontSize: '1.4rem' }}>{emoji}</span>
                <h3 style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: 'var(--text)',
                  letterSpacing: '-0.01em',
                }}>
                  {title}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {skills.map(skill => (
                  <span key={skill} className="tag">
                    <TechIcon name={skill} />{skill}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
