import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import useFinePointer from '../hooks/useFinePointer'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const HOVER_SELECTOR = 'a, button, .card, [data-cursor-hover]'

export default function CustomCursor() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced

  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const dotX = useSpring(mx, { stiffness: 700, damping: 45, mass: 0.4 })
  const dotY = useSpring(my, { stiffness: 700, damping: 45, mass: 0.4 })
  const ringX = useSpring(mx, { stiffness: 200, damping: 26, mass: 0.6 })
  const ringY = useSpring(my, { stiffness: 200, damping: 26, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return

    document.body.classList.add('custom-cursor-active')

    const handleMove = e => {
      mx.set(e.clientX)
      my.set(e.clientY)
      setVisible(true)
    }
    const handleOver = e => setHovering(!!e.target.closest(HOVER_SELECTOR))
    const handleLeaveDoc = () => setVisible(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseover', handleOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleLeaveDoc)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      document.documentElement.removeEventListener('mouseleave', handleLeaveDoc)
    }
  }, [enabled, mx, my])

  if (!enabled) return null

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.7 : 1,
          backgroundColor: hovering ? 'rgba(88, 152, 255, 0.10)' : 'rgba(88, 152, 255, 0)',
          borderColor: hovering ? 'rgba(88, 152, 255, 0.55)' : 'rgba(44, 69, 128, 1)',
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  )
}
