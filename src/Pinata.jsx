const COLORES = ['#ff4d8d', '#ffb627', '#22c7b8', '#8b5cf6', '#ff6b35', '#3b82f6', '#84cc16']

// Piñata tradicional de siete picos
export default function Pinata({ dulces = 0, golpe, grietas = 0, onClick }) {
  const picos = COLORES.map((color, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2
    const p = (r, d) => `${150 + r * Math.cos(a + d)},${170 + r * Math.sin(a + d)}`
    return (
      <g key={color}>
        <polygon points={`${p(55, -0.35)} ${p(128, 0)} ${p(55, 0.35)}`} fill={color} />
        <path d={`M${p(128, 0)} l-7 22 M${p(128, 0)} l0 26 M${p(128, 0)} l7 22`} stroke={color} strokeWidth="3" fill="none" />
      </g>
    )
  })
  // Los dulces que se ven crecen con cada participación (máximo 35)
  const visibles = Array.from({ length: Math.min(dulces, 35) }, (_, i) => {
    const r = 9 * Math.sqrt(i + 0.5)
    const a = i * 2.4
    return <circle key={i} cx={150 + r * Math.cos(a)} cy={170 + r * Math.sin(a)} r="5" fill={COLORES[i % 7]} stroke="#fff" strokeWidth="1.5" />
  })
  return (
    <button type="button" onClick={onClick} aria-label="Tocar la piñata" className="mx-auto block w-full max-w-xs cursor-pointer">
      <svg viewBox="0 0 300 330" className={golpe ? 'golpe' : 'columpio'}>
        <line x1="150" y1="0" x2="150" y2="110" stroke="#f5deb3" strokeWidth="3" />
        {picos}
        <circle cx="150" cy="170" r="62" fill="#e11d74" />
        {[-36, -12, 12, 36].map((y) => (
          <path key={y} d={`M${150 - Math.sqrt(3844 - y * y)} ${170 + y} q15 9 30 0 t30 0 t30 0`} stroke="#ffd166" strokeWidth="6" fill="none" opacity=".8" />
        ))}
        {visibles}
        {['M150 108l-10 30 16 18-12 24', 'M205 150l-28 8-4 22-22 14 6 30', 'M95 195l30-6 14 20 30-4 12 22'].slice(0, grietas).map((d) => (
          <path key={d} d={d} stroke="#1e1b4b" strokeWidth="4" fill="none" strokeLinejoin="round" />
        ))}
      </svg>
    </button>
  )
}
