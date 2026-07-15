import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import MagneticButton from './MagneticButton'

const LINKS = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#projects',   label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight whichever section currently sits in the
  // "reading band" of the viewport.
  useEffect(() => {
    const sections = LINKS
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          inset: '0 0 auto',
          height: 64,
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 36px',
          background: scrolled ? 'rgba(7, 12, 27, 0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(18px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          transition: 'background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        }}
      >
        {/* ── Logo ── */}
        <a href="#home" style={{
          fontFamily: 'var(--font-head)',
          fontWeight: 800,
          fontSize: '1.2rem',
          color: 'var(--text)',
          letterSpacing: '-0.02em',
        }}>
          Sojib<span className="gradient-text">.</span>
        </a>

        {/* ── Desktop links ── */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} style={{
              position: 'relative',
              fontSize: '0.875rem',
              fontWeight: 500,
              padding: '4px 0',
              color: active === href ? 'var(--text)' : 'var(--muted)',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => { if (active !== href) e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={e => { if (active !== href) e.currentTarget.style.color = 'var(--muted)' }}
            >
              {label}
              {active === href && (
                <motion.span
                  layoutId="nav-underline"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  style={{
                    position: 'absolute',
                    left: 0, right: 0, bottom: -6,
                    height: 2,
                    borderRadius: 99,
                    background: 'linear-gradient(90deg, var(--blue), var(--purple))',
                  }}
                />
              )}
            </a>
          ))}
          <MagneticButton
            as="a"
            href="mailto:ahmed.sojib0456@gmail.com"
            className="btn btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
          >
            Hire Me ✨
          </MagneticButton>
        </div>

        {/* ── Hamburger ── */}
        <button
          className="show-mobile"
          onClick={() => setOpen(v => !v)}
          style={{
            background: 'none', border: 'none',
            color: 'var(--text)', cursor: 'pointer', padding: 6,
          }}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: 64, left: 0, right: 0,
              zIndex: 998,
              background: 'rgba(7,12,27,0.97)',
              backdropFilter: 'blur(18px)',
              borderBottom: '1px solid var(--border)',
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href}
                onClick={() => setOpen(false)}
                style={{
                  fontSize: '1rem', fontWeight: 500,
                  color: active === href ? 'var(--blue)' : 'var(--text)',
                }}>
                {label}
              </a>
            ))}
            <a href="mailto:ahmed.sojib0456@gmail.com"
              className="btn btn-primary"
              style={{ justifyContent: 'center' }}
              onClick={() => setOpen(false)}>
              Hire Me ✨
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
