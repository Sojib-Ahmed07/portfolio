import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/**
 * Wraps the shared `.card` look with two optional, mouse-driven touches:
 *  - glow: a soft radial highlight that follows the cursor, painted as a
 *    `backgroundImage` layered over the `.card` class's own background
 *    color (no extra wrapper element, so callers' own flex/grid layouts
 *    on their children are completely undisturbed)
 *  - tilt: a few degrees of 3D rotation toward the cursor (reserved for
 *    a small number of "hero" cards so it stays a signature, not noise)
 *
 * Both settle back to neutral on mouseleave, and both simply never
 * trigger on touch devices since there's no mousemove to drive them.
 */
export default function TiltCard({
  as = 'div',
  tilt = false,
  tiltStrength = 5,
  glow = true,
  className = '',
  style = {},
  children,
  ...props
}) {
  const reduced = usePrefersReducedMotion()
  const allowTilt = tilt && !reduced

  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const springCfg = { stiffness: 300, damping: 30, mass: 0.5 }

  const rotateX = useSpring(useTransform(y, [0, 1], [tiltStrength, -tiltStrength]), springCfg)
  const rotateY = useSpring(useTransform(x, [0, 1], [-tiltStrength, tiltStrength]), springCfg)

  const glowX = useTransform(x, v => `${v * 100}%`)
  const glowY = useTransform(y, v => `${v * 100}%`)
  const backgroundImage = useMotionTemplate`radial-gradient(220px circle at ${glowX} ${glowY}, rgba(88,152,255,0.14), transparent 70%)`

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }
  function handleMouseLeave() {
    x.set(0.5)
    y.set(0.5)
  }

  const MotionTag = motion[as]
  const trackMouse = glow || allowTilt

  return (
    <MotionTag
      className={`card ${className}`}
      onMouseMove={trackMouse ? handleMouseMove : undefined}
      onMouseLeave={trackMouse ? handleMouseLeave : undefined}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...(glow ? { backgroundImage } : {}),
        ...(allowTilt ? { rotateX, rotateY, transformPerspective: 800 } : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
