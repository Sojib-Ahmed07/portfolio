import { motion } from 'framer-motion'
import { ExternalLink, Star, Hammer, Sparkles, CheckCircle2 } from 'lucide-react'
import { FaGithub } from "react-icons/fa";
import TiltCard from './TiltCard'
import TechIcon from './TechIcon'

const BADGE_ICONS = {
  'Featured':     Sparkles,
  'Solo Project': Star,
}

const PROJECTS = [
  {
    emoji:   '🏪',
    title:   'NexMart',
    badges:  ['Featured', 'Solo Project'],
    year:    '2026',
    tilt:    true,
    desc:    'A full multi-vendor marketplace with three separate roles — shoppers browse and buy from multiple sellers in one cart, sellers manage their own storefronts, and admins approve seller applications and monitor the platform.',
    highlights: [
      'SSLCommerz payments (bKash, Nagad, cards) with atomic transactions & a duplicate-payment guard',
      'Better Auth with revocable, PostgreSQL-backed sessions — every route checked server-side',
      'Automated verification & password-reset emails via Brevo',
      'Dark/light mode, SSR-safe persistent cart, Embla carousel hero',
    ],
    tech: [
      'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Neon',
      'Better Auth', 'SSLCommerz', 'Cloudinary', 'Brevo', 'Tailwind CSS v4', 'Vercel',
    ],
    github: 'https://github.com/Sojib-Ahmed07/nexmart',
    live:   'https://nexmart-labs.vercel.app',
  },
  {
    emoji:   '🛒',
    title:   'Craftora',
    badges:  ['Solo Project'],
    year:    '2026',
    tilt:    false,
    desc:    'A full-stack e-commerce platform built solo from scratch — separate user and admin dashboards covering product management, cart, order tracking, and payment integration.',
    highlights: [
      'Role-based authentication with Better Auth across user & admin dashboards',
      'Real-time admin analytics dashboard built with Recharts',
    ],
    tech: [
      'Next.js', 'TypeScript', 'Better Auth',
      'Prisma ORM', 'PostgreSQL', 'Neon',
      'Recharts', 'Vercel',
    ],
    github: 'https://github.com/Sojib-Ahmed07/craftora',
    live:   'https://craftora-kohl.vercel.app',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Projects() {
  return (
    <section
      className="section"
      id="projects"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.p variants={fadeUp} className="section-label">Projects</motion.p>

        <motion.h2 variants={fadeUp} style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: 10,
          letterSpacing: '-0.02em',
        }}>
          What I've built 🚀
        </motion.h2>

        <motion.p variants={fadeUp} style={{
          color: 'var(--muted)',
          marginBottom: 52,
          fontSize: '1rem',
        }}>
          Real projects, real code, real deployment.
        </motion.p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {PROJECTS.map(({ emoji, title, badges, year, tilt, desc, highlights, tech, github, live }) => (
            <TiltCard
              key={title}
              variants={fadeUp}
              tilt={tilt}
              tiltStrength={2.5}
              style={{ padding: '32px' }}
            >
              {/* Subtle glow accent */}
              <div style={{
                position: 'absolute',
                top: -60, right: -60,
                width: 300, height: 300,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(88,152,255,0.06) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              {/* Header row */}
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
                marginBottom: 18,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontSize: '2rem' }}>{emoji}</span>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-head)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      marginBottom: 6,
                    }}>
                      {title}
                    </h3>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {badges.map(badge => {
                        const BadgeIcon = BADGE_ICONS[badge]
                        return (
                          <span key={badge} className="tag">
                            {BadgeIcon && <BadgeIcon size={10} />}
                            {badge}
                          </span>
                        )
                      })}
                      <span className="tag">{year}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
                  <a href={github} target="_blank" rel="noopener noreferrer"
                    className="btn btn-ghost"
                    style={{ padding: '7px 15px', fontSize: '0.82rem' }}>
                    <FaGithub /> Code
                  </a>
                  <a href={live} target="_blank" rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '7px 15px', fontSize: '0.82rem' }}>
                    <ExternalLink size={15} /> Live
                  </a>
                </div>
              </div>

              {/* Description */}
              <p style={{
                color: 'var(--muted)',
                lineHeight: 1.78,
                marginBottom: 20,
                maxWidth: 680,
                fontSize: '0.95rem',
              }}>
                {desc}
              </p>

              {/* Highlights */}
              <ul style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '8px 20px',
                marginBottom: 24,
                maxWidth: 900,
                listStyle: 'none',
              }}>
                {highlights.map(h => (
                  <li key={h} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    fontSize: '0.86rem',
                    color: 'var(--muted-hi)',
                    lineHeight: 1.5,
                  }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--blue)', flexShrink: 0, marginTop: 3 }} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {tech.map(t => (
                  <span key={t} className="tag"><TechIcon name={t} />{t}</span>
                ))}
              </div>
            </TiltCard>
          ))}

          {/* Coming soon card */}
          <motion.div
            variants={fadeUp}
            className="card"
            style={{
              padding: '32px',
              textAlign: 'center',
              borderStyle: 'dashed',
              opacity: 0.55,
            }}
          >
            <Hammer size={28} style={{ color: 'var(--muted)', margin: '0 auto 12px' }} />
            <h3 style={{
              fontFamily: 'var(--font-head)',
              fontSize: '1rem',
              fontWeight: 700,
              marginBottom: 8,
              color: 'var(--text)',
            }}>
              More projects coming soon...
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
              Currently building more projects for my portfolio. Stay tuned! 👀
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}
