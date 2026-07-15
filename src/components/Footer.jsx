import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const LINKS = [
  { href: 'https://github.com/Sojib-Ahmed07',                  Icon: FiGithub },
  { href: 'https://www.linkedin.com/in/sojib-ahmed-6814a0387', Icon: FiLinkedin },
  { href: 'mailto:ahmed.sojib0456@gmail.com',                  Icon: FiMail },
]

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '36px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 18,
    }}>
      {/* Social icons */}
      <div style={{ display: 'flex', gap: 20 }}>
        {LINKS.map(({ href, Icon }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            style={{
              color: 'var(--muted)',
              transition: 'color 0.2s',
              padding: 4,
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            aria-label={href}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>

      {/* Credit line */}
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', textAlign: 'center' }}>
        Built with ❤️ by{' '}
        <span style={{ color: 'var(--text)', fontWeight: 600 }}>Sojib Ahmed</span>
        {' '}· {new Date().getFullYear()}
      </p>
    </footer>
  )
}