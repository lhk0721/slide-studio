// 환경의 공간을 설계도처럼 그린 그림. 가로 4m, 높이 2.5m, 깊이 3m 이고 포획기는 바닥 중앙이다.
// 치수는 FlyTracker 요약 문서의 환경 parameter 표(버전 7)에서 가져왔다.
const W = 4, H = 2.5, D = 3
const S = 100            // 1m 의 길이(viewBox 단위)
const KZ = 0.6           // 깊이 방향의 줄임 비율
const COS = Math.cos(Math.PI / 6), SIN = Math.sin(Math.PI / 6)
const OX = 96, OY = 372

const P = (x, y, z) => [OX + x * S + z * S * KZ * COS, OY - y * S - z * S * KZ * SIN]
const line = (a, b) => ({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] })

// 보이는 모서리 아홉, 가려진 모서리 셋
const solid = [
  [[0, 0, 0], [W, 0, 0]], [[0, H, 0], [W, H, 0]], [[0, 0, 0], [0, H, 0]], [[W, 0, 0], [W, H, 0]],
  [[0, H, 0], [0, H, D]], [[W, H, 0], [W, H, D]], [[0, H, D], [W, H, D]],
  [[W, 0, 0], [W, 0, D]], [[W, 0, D], [W, H, D]],
]
const hidden = [[[0, 0, D], [W, 0, D]], [[0, 0, D], [0, H, D]], [[0, 0, 0], [0, 0, D]]]

// 치수선: 두 점을 (dx, dy) 만큼 밖으로 옮겨 긋고 가운데에 글자를 둔다
function Dim({ a, b, dx, dy, label, tx = 0, ty = 0 }) {
  const p = [a[0] + dx, a[1] + dy], q = [b[0] + dx, b[1] + dy]
  return (
    <g>
      <line {...line(a, p)} className="ext" />
      <line {...line(b, q)} className="ext" />
      <line {...line(p, q)} className="dim" markerStart="url(#ft-tick)" markerEnd="url(#ft-tick)" />
      <text x={(p[0] + q[0]) / 2 + tx} y={(p[1] + q[1]) / 2 + ty} className="dimText" textAnchor="middle">{label}</text>
    </g>
  )
}

export default function RoomPlan({ className, aimerColor, flyColor }) {
  const aimer = P(W / 2, 0, D / 2)
  const fly = P(1.05, 1.7, 1.3)
  const flyFloor = P(1.05, 0, 1.3)
  return (
    <svg className={className} viewBox="0 0 700 440" role="img" aria-label="가로 4m, 높이 2.5m, 깊이 3m 공간. 포획기는 바닥 중앙, 초파리는 seed 에 따라 생성">
      <defs>
        <marker id="ft-tick" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
          <line x1="5" y1="1" x2="5" y2="9" stroke="var(--muted)" strokeWidth="1.4" />
        </marker>
      </defs>
      <style>{`
        .edge { stroke: var(--text); stroke-width: 2.4; stroke-linecap: round; }
        .back { stroke: var(--ghost); stroke-width: 1.4; stroke-dasharray: 5 5; }
        .ext  { stroke: var(--ghost); stroke-width: 1; }
        .dim  { stroke: var(--muted); stroke-width: 1.2; }
        .drop { stroke: var(--ghost); stroke-width: 1; stroke-dasharray: 3 4; }
        .dimText { font-size: 19px; font-weight: 600; fill: var(--sub); }
        .name { font-size: 18px; font-weight: 700; fill: var(--text); }
        .note { font-size: 15px; font-weight: 400; fill: var(--muted); }
      `}</style>

      {hidden.map(([a, b], i) => <line key={`h${i}`} {...line(P(...a), P(...b))} className="back" />)}
      {/* 바닥 중앙을 찾는 대각선 */}
      <line {...line(P(0, 0, 0), P(W, 0, D))} className="drop" />
      <line {...line(P(W, 0, 0), P(0, 0, D))} className="drop" />
      {solid.map(([a, b], i) => <line key={`s${i}`} {...line(P(...a), P(...b))} className="edge" />)}

      <Dim a={P(0, 0, 0)} b={P(W, 0, 0)} dx={0} dy={34} label="4 m" ty={24} />
      <Dim a={P(0, 0, 0)} b={P(0, H, 0)} dx={-34} dy={0} label="2.5 m" tx={-34} ty={6} />
      <Dim a={P(W, 0, 0)} b={P(W, 0, D)} dx={30} dy={18} label="3 m" tx={30} ty={18} />

      {/* 초파리: 공중의 한 점과 바닥으로 내린 선 */}
      <line {...line(fly, flyFloor)} className="drop" />
      <circle cx={fly[0]} cy={fly[1]} r="7" fill={flyColor} />
      <text x={fly[0] + 16} y={fly[1] - 4} className="name">초파리 위치</text>
      <text x={fly[0] + 16} y={fly[1] + 17} className="note">seed에 따라 생성</text>

      {/* 포획기: 바닥 중앙 */}
      <circle cx={aimer[0]} cy={aimer[1]} r="7" fill={aimerColor} />
      <text x={aimer[0] + 16} y={aimer[1] - 2} className="name">포획기 위치</text>
      <text x={aimer[0] + 16} y={aimer[1] + 19} className="note">바닥 중앙</text>
    </svg>
  )
}