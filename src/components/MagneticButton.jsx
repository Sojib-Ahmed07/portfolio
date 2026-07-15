import { motion, useMotionValue, useSpring } from 'framer-motion'
import useFinePointer from '../hooks/useFinePointer'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/**
 * A restrained magnetic-pull effect: the button drifts a few pixels
 * toward the cursor within its own bounds, then springs back. Reserved
 * for primary CTAs — used everywhere it would stop feeling special.
 */
export default function MagneticButton({ as = 'a', strength = 0.25, className = '', style = {}, children, ...props }) {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springCfg = { stiffness: 300, damping: 20, mass: 0.5 }
  const sx = useSpring(x, springCfg)
  const sy = useSpring(y, springCfg)

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * strength)
    y.set((e.clientY - rect.top - rect.height / 2) * strength)
  }
  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className}
      style={enabled ? { ...style, x: sx, y: sy } : style}
      onMouseMove={enabled ? handleMouseMove : undefined}
      onMouseLeave={enabled ? handleMouseLeave : undefined}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
