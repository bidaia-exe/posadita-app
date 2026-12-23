const COLORES = ['#ff4d8d', '#ff8a1f', '#22c7b8', '#8b5cf6', '#ffc43d']

export function PapelPicado() {
  return (
    <svg viewBox="0 0 400 70" className="-mx-5 block w-[calc(100%+2.5rem)] max-w-none" aria-hidden="true">
      <path d="M0 4Q200 18 400 4" stroke="#f5deb3" fill="none" />
      {COLORES.map((c, i) => {
        const y = [5, 9, 11, 9, 5][i]
        return (
          <g key={c} transform={`translate(${i * 80 + 4} ${y})`}>
            <g className="ondea" style={{ animationDelay: `${i * -0.6}s` }}>
              {/* Los huecos se logran con fill-rule evenodd */}
              <path fillRule="evenodd" fill={c} d="M0 0h72v46l-9 9-9-9-9 9-9-9-9 9-9-9-9 9-9-9z M36 10l5 9 9 5-9 5-5 9-5-9-9-5 9-5z M10 8a5 5 0 1 0 .1 0z M62 8a5 5 0 1 0 .1 0z M10 32a5 5 0 1 0 .1 0z M62 32a5 5 0 1 0 .1 0z" />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export function Focos() {
  return (
    <svg viewBox="0 0 400 40" className="-mx-5 block w-[calc(100%+2.5rem)] max-w-none" aria-hidden="true">
      <path d="M0 4q50 30 100 0t100 0 100 0 100 0" stroke="#6d63a8" strokeWidth="1.5" fill="none" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 17 + i * 33.3
        const t = (x % 100) / 100
        const y = 4 + 60 * t * (1 - t)
        return <ellipse key={i} className="foco" style={{ animationDelay: `${(i % 3) * 0.5}s`, color: COLORES[i % 5] }} cx={x} cy={y + 6} rx="4" ry="6" fill="currentColor" />
      })}
    </svg>
  )
}

export function Pueblo() {
  return (
    <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="-mx-5 mt-10 block h-20 w-[calc(100%+2.5rem)] max-w-none" aria-hidden="true">
      <path fill="#2b2462" d="M0 90V50h30V36h34v24h24V44l24-16 24 16v20h30V30h14V14l12-10 12 10v16h14v30h36V42h40v20h26V34l22-14 22 14v24h36v32z" />
      {[[40, 46], [108, 50], [196, 36], [258, 52], [330, 44], [372, 68]].map(([x, y]) => <rect key={x} x={x} y={y} width="8" height="11" rx="4" fill="#ffc43d" />)}
    </svg>
  )
}
