import { TECH_ICONS } from '../data/techIcons'

export default function TechIcon({ name, size = 12 }) {
  const Icon = TECH_ICONS[name]
  if (!Icon) return null
  return <Icon size={size} style={{ flexShrink: 0 }} aria-hidden="true" />
}
