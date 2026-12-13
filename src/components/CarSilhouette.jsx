import { useId } from 'react'

// Silhueta lateral estilizada, usada enquanto não há fotos recortadas dos carros.
// O carro aponta para a esquerda (sentido do movimento no hero).
const BODIES = {
  suv: {
    body: 'M40,200 L40,172 Q42,150 72,145 L168,138 L246,84 Q262,72 290,70 L556,68 Q598,68 624,88 L690,136 Q744,143 764,160 L772,190 Q772,206 756,208 L682,208 A62,62 0 0 0 558,208 L252,208 A62,62 0 0 0 128,208 L62,208 Q40,208 40,200 Z',
    windows: [
      'M266,92 L294,80 L436,78 L436,134 L218,139 Z',
      'M448,78 L552,78 Q584,79 602,95 L642,133 L448,134 Z',
    ],
    crease: 'M74,162 L742,154',
    head: { x: 758, y: 158 },
    tail: { x: 42, y: 160 },
    lift: 1.32,
  },
  sedan: {
    body: 'M36,198 Q36,170 70,164 L206,152 L296,100 Q318,88 346,87 L520,87 Q552,88 578,104 L664,150 Q742,156 762,174 L768,194 Q768,206 752,208 L682,208 A62,62 0 0 0 558,208 L252,208 A62,62 0 0 0 128,208 L56,208 Q36,208 36,198 Z',
    windows: [
      'M300,108 Q318,96 344,96 L440,96 L440,146 L232,150 Z',
      'M452,96 L518,96 Q546,97 568,110 L626,146 L452,146 Z',
    ],
    crease: 'M70,174 L748,170',
    head: { x: 754, y: 172 },
    tail: { x: 38, y: 172 },
    lift: 1.18,
  },
}

function Wheel({ cx, rimId }) {
  const spokes = [0, 72, 144, 216, 288]
  return (
    <g className="car-wheel">
      <circle cx={cx} cy="208" r="53" fill="#0a0c0f" />
      <circle cx={cx} cy="208" r="36" fill={`url(#${rimId})`} stroke="#3c434c" strokeWidth="2" />
      {spokes.map((a) => (
        <rect
          key={a}
          x={cx - 4}
          y="178"
          width="8"
          height="30"
          rx="3"
          fill="#1a1e24"
          transform={`rotate(${a} ${cx} 208)`}
        />
      ))}
      <circle cx={cx} cy="208" r="8" fill="#2a3038" stroke="#59616b" strokeWidth="1.5" />
    </g>
  )
}

export default function CarSilhouette({ type = 'suv', color = '#2b3a4a', lights = true, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const b = BODIES[type] ?? BODIES.suv
  const ids = {
    sheen: `sheen-${uid}`,
    glass: `glass-${uid}`,
    rim: `rim-${uid}`,
    beam: `beam-${uid}`,
    shadow: `shadow-${uid}`,
    glow: `glow-${uid}`,
  }

  return (
    <svg className={`car-svg ${className}`} viewBox="0 0 800 240" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id={ids.sheen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0.1" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={ids.glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a3440" />
          <stop offset="0.5" stopColor="#0b1016" />
          <stop offset="1" stopColor="#151c24" />
        </linearGradient>
        <radialGradient id={ids.rim}>
          <stop offset="0" stopColor="#9aa3ad" />
          <stop offset="1" stopColor="#3a4048" />
        </radialGradient>
        <linearGradient id={ids.beam} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fff6e6" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff6e6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={ids.shadow}>
          <stop offset="0" stopColor="#000" stopOpacity="0.75" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <filter id={ids.glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={`${ids.glow}-beam`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <ellipse cx="400" cy="232" rx="400" ry="22" fill={`url(#${ids.shadow})`} />

      <g transform="translate(800 0) scale(-1 1)">
        {lights && (
          <path
            d={`M${b.head.x},${b.head.y - 4} L1060,${b.head.y - 50} L1060,${b.head.y + 60} Z`}
            fill={`url(#${ids.beam})`}
            filter={`url(#${ids.glow}-beam)`}
            className="car-beam"
          />
        )}
        <g transform={`translate(0 208) scale(1 ${b.lift}) translate(0 -208)`}>
        <path d={b.body} fill={color} />
        <path d={b.body} fill={`url(#${ids.sheen})`} />
        <path d={b.crease} stroke="#fff" strokeOpacity="0.18" strokeWidth="2" fill="none" />
        {b.windows.map((d) => (
          <path key={d} d={d} fill={`url(#${ids.glass})`} stroke="#000" strokeOpacity="0.4" />
        ))}
        <rect x={b.head.x - 16} y={b.head.y - 3} width="22" height="7" rx="3.5" fill="#fffaf0" />
        {lights && (
          <rect x={b.head.x - 18} y={b.head.y - 6} width="26" height="13" rx="6" fill="#fff4dd" opacity="0.7" filter={`url(#${ids.glow})`} />
        )}
        <rect x={b.tail.x} y={b.tail.y} width="9" height="16" rx="3" fill="#e0331f" />
        {lights && (
          <rect x={b.tail.x - 4} y={b.tail.y - 4} width="17" height="24" rx="6" fill="#ff3b22" opacity="0.6" filter={`url(#${ids.glow})`} />
        )}
        </g>
        <Wheel cx={190} rimId={ids.rim} />
        <Wheel cx={620} rimId={ids.rim} />
      </g>
    </svg>
  )
}
