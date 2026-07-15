import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

const TIMELINE = [
  {
    emoji: '🎓',
    title: 'Complete Web Development Course — Batch 12',
    place: 'Programming Hero',
    date:  '2026',
    desc:  'Completed an intensive full-stack curriculum covering HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB, and end-to-end project development. Certificate of completion awarded.',
  },
  {
    emoji: '📚',
    title: 'Higher Secondary Certificate (HSC) — Commerce',
    place: 'Dhaka Board',
    date:  'GPA 4.50 / 5.00',
    desc:  '',
  }
]

const slideIn = {
  hidden: { opacity: 0, x: -24 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Experience() {
  return (
    <section
      className="section"
      id="experience"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.p variants={slideIn} className="section-label">Background</motion.p>

        <motion.h2 variants={slideIn} style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: 10,
          letterSpacing: '-0.02em',
        }}>
          Experience & Education 🎯
        </motion.h2>

        <motion.p variants={slideIn} style={{
          color: 'var(--muted)',
          marginBottom: 56,
          fontSize: '1rem',
        }}>
          My journey so far.
        </motion.p>

        {/* ── Timeline ── */}
        <div style={{ position: 'relative', paddingLeft: 28 }}>

          {/* Vertical gradient line */}
          <div style={{
            position: 'absolute',
            left: 0, top: 8, bottom: 0,
            width: 2,
            background: 'linear-gradient(to bottom, var(--blue) 0%, var(--purple) 60%, transparent 100%)',
            borderRadius: 99,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {TIMELINE.map(({ emoji, title, place, date, desc }, idx) => (
              <motion.div
                key={idx}
                variants={slideIn}
                style={{ position: 'relative', paddingLeft: 28, paddingBottom: 20 }}
              >
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: -35,
                  top: 20,
                  width: 13,
                  height: 13,
                  borderRadius: '50%',
                  background: 'var(--blue)',
                  border: '2.5px solid var(--bg)',
                  boxShadow: '0 0 10px rgba(88, 152, 255, 0.45)',
                  zIndex: 1,
                }} />

                <TiltCard
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  style={{ padding: '18px 22px' }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginBottom: desc ? 10 : 0,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{emoji}</span>
                      <div>
                        <h3 style={{
                          fontSize: '0.93rem',
                          fontWeight: 700,
                          color: 'var(--text)',
                          letterSpacing: '-0.01em',
                          marginBottom: 3,
                        }}>
                          {title}
                        </h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{place}</p>
                      </div>
                    </div>
                    <span className="tag" style={{ flexShrink: 0 }}>{date}</span>
                  </div>

                  {desc && (
                    <p style={{
                      color: 'var(--muted)',
                      fontSize: '0.86rem',
                      lineHeight: 1.72,
                      paddingLeft: 37,
                    }}>
                      {desc}
                    </p>
                  )}
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
