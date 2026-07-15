import { motion } from 'framer-motion'
import TiltCard from './TiltCard'
import TechIcon from './TechIcon'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const STATS = [
  { emoji: '🛒', value: '2+',  label: 'Live Projects' },
  { emoji: '⚡', value: '20+', label: 'Technologies' },
  { emoji: '🎓', value: '1',   label: 'Certification' },
]

const LEARNING = ['NestJS', 'System Design', 'DevOps']

export default function About() {
  return (
    <section
      className="section"
      id="about"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.p variants={fadeUp} className="section-label">About Me</motion.p>

        <motion.h2 variants={fadeUp} style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: 44,
          letterSpacing: '-0.02em',
        }}>
          A developer who loves<br />
          <span className="gradient-text">building real things 🧱</span>
        </motion.h2>

        <motion.div variants={fadeUp} className="about-grid">

          {/* ── Left: Text ── */}
          <div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.82, marginBottom: 20 }}>
              I'm a self-taught Full-Stack Developer from Dhaka, Bangladesh 🇧🇩.
              I started with the Programming Hero web development programme and never
              stopped building. I work primarily with the JavaScript & TypeScript
              ecosystem, end to end — from UI to database to deployment.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.82, marginBottom: 36 }}>
              My most advanced build is <strong style={{ color: 'var(--text)' }}>NexMart</strong>,
              a multi-vendor marketplace with separate shopper, seller, and admin roles,
              real payment processing, and server-side session auth. Before that came{' '}
              <strong style={{ color: 'var(--text)' }}>Craftora</strong>, a full-stack
              e-commerce platform with its own admin analytics dashboard — both built
              solo, end to end. I'm always learning, always shipping.
            </p>

            {/* Currently learning */}
            <p style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: 'var(--blue)',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}>
              Currently exploring
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {LEARNING.map(name => (
                <span key={name} className="tag"><TechIcon name={name} />{name}</span>
              ))}
            </div>
          </div>

          {/* ── Right: Stats ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {STATS.map(({ emoji, value, label }) => (
              <TiltCard
                key={label}
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                style={{
                  padding: '22px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <span style={{ fontSize: '2rem', flexShrink: 0 }}>{emoji}</span>
                <div>
                  <p style={{
                    fontSize: '2rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-head)',
                    color: 'var(--text)',
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                  }}>
                    {value}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
                    {label}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>

        </motion.div>
      </motion.div>
    </section>
  )
}
