// A single rising signal line. Static when the visitor prefers reduced motion (handled in CSS).
const PATH =
  'M0 170 L170 170 C230 170 250 160 290 160 S370 168 420 148 S510 158 550 126 S640 136 700 96 S800 106 860 56 S980 66 1040 28 L1200 12'

export default function SurgeLine() {
  return (
    <svg className="surge" viewBox="0 0 1200 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="surge-base" d={PATH} pathLength="1000" />
      <path className="surge-pulse" d={PATH} pathLength="1000" />
    </svg>
  )
}
