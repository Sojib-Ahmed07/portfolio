import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import TiltCard from './TiltCard'
import MagneticButton from './MagneticButton'

const CONTACTS = [
  {
    emoji: '✉️',
    label: 'Email',
    value: 'ahmed.sojib0456@gmail.com',
    sub:   'Best way to reach me',
    href:  'mailto:ahmed.sojib0456@gmail.com',
  },
  {
    emoji: '📱',
    label: 'Phone',
    value: '+880 1904-469466',
    sub:   'Call or WhatsApp',
    href:  'tel:+8801904469466',
  },
  {
    emoji: '🐙',
    label: 'GitHub',
    value: 'Sojib-Ahmed07',
    sub:   'See my code & projects',
    href:  'https://github.com/Sojib-Ahmed07',
  },
  {
    emoji: '💼',
    label: 'LinkedIn',
    value: 'sojib-ahmed',
    sub:   "Let's connect professionally",
    href:  'https://www.linkedin.com/in/sojib-ahmed-6814a0387',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Contact() {
  return (
    <section
      className="section"
      id="contact"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.p variants={fadeUp} className="section-label">Contact</motion.p>

        <motion.h2 variants={fadeUp} style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: 10,
          letterSpacing: '-0.02em',
        }}>
          Let's work together 🤝
        </motion.h2>

        <motion.p variants={fadeUp} style={{
          color: 'var(--muted)',
          fontSize: '1rem',
          lineHeight: 1.75,
          maxWidth: 480,
          marginBottom: 52,
        }}>
          I'm currently open to internship and junior developer opportunities.
          If you have a role that could be a good fit, or just want to say hi —
          I'd love to hear from you!
        </motion.p>

        {/* Contact cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 14,
          marginBottom: 44,
        }}>
          {CONTACTS.map(({ emoji, label, value, sub, href }) => (
            <TiltCard
              as="a"
              key={label}
              href={href}
              target={href.startsWith('mailto') || href.startsWith('tel') ? undefined : '_blank'}
              rel="noopener noreferrer"
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              style={{
                padding: '24px',
                display: 'block',
                cursor: 'pointer',
              }}
            >
              <span style={{
                fontSize: '1.8rem',
                display: 'block',
                marginBottom: 14,
              }}>
                {emoji}
              </span>
              <p style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: 'var(--blue)',
                textTransform: 'uppercase',
                marginBottom: 5,
              }}>
                {label}
              </p>
              <p style={{
                fontWeight: 600,
                color: 'var(--text)',
                fontSize: '0.9rem',
                marginBottom: 5,
                wordBreak: 'break-all',
              }}>
                {value}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{sub}</p>
            </TiltCard>
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={fadeUp}>
          <MagneticButton
            as="a"
            href="mailto:ahmed.sojib0456@gmail.com"
            className="btn btn-primary"
            style={{ fontSize: '0.95rem', padding: '13px 28px' }}
          >
            <Send size={17} /> Send me a message
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
