import { motion } from 'framer-motion'
import { Mail, ArrowRight, Download, ChevronDown } from 'lucide-react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import MagneticButton from './MagneticButton'


const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const SOCIALS = [
  {
    label: 'GitHub',
    href:  'https://github.com/Sojib-Ahmed07',
    icon:  <FaGithub />,
  },
  {
    label: 'LinkedIn',
    href:  'https://www.linkedin.com/in/sojib-ahmed-6814a0387',
    icon:  <FaLinkedin />,
  },
  {
    label: 'Email',
    href:  'mailto:ahmed.sojib0456@gmail.com',
    icon:  <Mail size={17} />,
  },
]

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '100px 24px 60px',
      maxWidth: 1080,
      margin: '0 auto',
      position: 'relative',
    }}>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ maxWidth: 680 }}
      >
        {/* Greeting */}
        <motion.p variants={item} style={{
          fontSize: '1.05rem',
          color: 'var(--muted-hi)',
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{ fontSize: '1.35rem' }}>👋</span> Hey there — I'm
        </motion.p>

        {/* Name */}
        <motion.h1 variants={item} style={{
          fontFamily: 'var(--font-head)',
          fontSize: 'clamp(2.8rem, 7vw, 4.4rem)',
          fontWeight: 800,
          color: 'var(--text)',
          letterSpacing: '-0.03em',
          marginBottom: 10,
          lineHeight: 1.05,
        }}>
          Sojib Ahmed
        </motion.h1>

        {/* Role */}
        <motion.h2 variants={item} className="gradient-text" style={{
          fontFamily: 'var(--font-head)',
          fontSize: 'clamp(1.3rem, 3.5vw, 1.9rem)',
          fontWeight: 700,
          marginBottom: 28,
          letterSpacing: '-0.02em',
        }}>
          Full-Stack Developer 🚀
        </motion.h2>

        {/* Description */}
        <motion.p variants={item} style={{
          fontSize: '1.05rem',
          color: 'var(--muted)',
          lineHeight: 1.78,
          maxWidth: 560,
          marginBottom: 44,
        }}>
          I build clean, scalable web applications with modern JavaScript & TypeScript —
          from responsive frontends to robust backends, auth systems, and cloud deployment.
          Constantly learning, always shipping. 🛠️
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={item} style={{
          display: 'flex',
          gap: 14,
          flexWrap: 'wrap',
          marginBottom: 52,
        }}>
          <MagneticButton as="a" href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={16} />
          </MagneticButton>
          <a
            href="/Sojib_Ahmed_CV.pdf"
            download
            className="btn btn-ghost"
          >
            Download CV <Download size={16} />
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {SOCIALS.map(({ label, href, icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '8px 16px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--muted)',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--blue)'
                e.currentTarget.style.borderColor = 'var(--border-hi)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--muted)'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              {icon} {label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="hide-mobile"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          marginLeft: -14,
          width: 28,
          height: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          border: '1px solid var(--border)',
          color: 'var(--muted)',
        }}
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          style={{ display: 'flex' }}
        >
          <ChevronDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  )
}
