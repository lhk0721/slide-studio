// 포획기의 행동 공간 그림. 가로축은 좌우 회전, 세로축은 위아래 회전이고 둘 다 -1 에서 1 이다.
// kind="discrete": 가만히, 좌, 우, 위, 아래 다섯 점. kind="continuous": 네모 안의 모든 점.
const X0 = 62, Y0 = 34, SIZE = 236   // 그림 칸의 왼쪽 위와 한 변
const LIM = 1.3
const sx = (v) => X0 + ((v + LIM) / (2 * LIM)) * SIZE
const sy = (v) => Y0 + ((LIM - v) / (2 * LIM)) * SIZE
const TICKS = [-1, 0, 1]
const DOTS = [[0, 0], [-1, 0], [1, 0], [0, 1], [0, -1]]

export default function ActionPlot({ kind, title, className }) {
  return (
    <svg className={className} viewBox="0 0 310 330" role="img" aria-label={title}>
      <style>{`
        .ap-title { font-size: 17px; font-weight: 700; fill: var(--text); }
        .ap-tick  { font-size: 14px; fill: var(--muted); }
        .ap-label { font-size: 15px; fill: var(--sub); }
        .ap-grid  { stroke: var(--rule); stroke-width: 1; }
        .ap-axis  { stroke: var(--ghost); stroke-width: 1.2; }
      `}</style>
      <text x={X0} y={20} className="ap-title">{title}</text>
      {TICKS.map((t) => (
        <g key={t}>
          <line x1={X0} x2={X0 + SIZE} y1={sy(t)} y2={sy(t)} className="ap-grid" />
          <text x={X0 - 10} y={sy(t) + 5} textAnchor="end" className="ap-tick">{t}</text>
          <text x={sx(t)} y={Y0 + SIZE + 20} textAnchor="middle" className="ap-tick">{t}</text>
        </g>
      ))}
      <line x1={X0} x2={X0} y1={Y0} y2={Y0 + SIZE} className="ap-axis" />
      <line x1={X0} x2={X0 + SIZE} y1={Y0 + SIZE} y2={Y0 + SIZE} className="ap-axis" />
      {kind === 'discrete'
        ? DOTS.map(([x, y]) => <circle key={`${x},${y}`} cx={sx(x)} cy={sy(y)} r="7" fill="#8c8c8c" stroke="#333333" strokeWidth="1.5" />)
        : <rect x={sx(-1)} y={sy(1)} width={sx(1) - sx(-1)} height={sy(-1) - sy(1)} fill="#dbe9f4" stroke="#0072b2" strokeWidth="2.5" />}
      <text x={X0 + SIZE / 2} y={Y0 + SIZE + 46} textAnchor="middle" className="ap-label">좌우 회전</text>
      <text transform={`translate(16 ${Y0 + SIZE / 2}) rotate(-90)`} textAnchor="middle" className="ap-label">위아래 회전</text>
    </svg>
  )
}