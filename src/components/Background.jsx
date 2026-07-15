// Fixed, viewport-pinned backdrop shown behind every section. Pure CSS
// animation (no JS/framer) since this is an infinite ambient loop, not
// an interaction — the right tool for a "just breathing" effect that
// never needs to be re-triggered or interrupted.
export default function Background() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="bg-blob bg-blob--blue" />
      <div className="bg-blob bg-blob--purple" />
      <div className="bg-grid" />
    </div>
  )
}
