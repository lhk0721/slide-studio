import { useEffect, useMemo, useState } from 'react'

// 초파리 한 마리의 비행 궤적을 공간 안에 그려 움직이는 그림. 투영은 RoomPlan 과 같다.
// data 는 assets/data/flight_*.json (web viewer 의 에피소드에서 뽑은 위치, 0.04초 간격, 단위 m).
// zoom 이면 방 전체 대신 궤적이 지난 범위만 확대해 그리고 눈금 막대를 둔다.
const KZ = 0.6
const COS = Math.cos(Math.PI / 6), SIN = Math.sin(Math.PI / 6)
const VW = 700, VH = 440
const TRAIL = 40   // 진하게 그리는 최근 점의 수(1.6초)
const HOLD = 1.2   // 끝에서 멈춰 있는 시간(초)

// speed 는 재생 배속이다. 방 전체로 그리면 실제 속도가 느리게 보여서 배속을 줄 수 있다.
export default function FlightPath({ data, zoom = false, speed = 1, color, className, label }) {
  const g = useMemo(() => {
    const [rw, rh, rd] = data.room
    // 방 좌표(x: -w/2~w/2, y: 0~h, z: 앞이 +)를 상자 좌표(0~w, 0~h, 0~d, 앞이 0)로 옮긴다
    const pts = data.fly.map(([x, y, z]) => [x + rw / 2, y, rd / 2 - z])
    let lo = [0, 0, 0], dim = [rw, rh, rd]
    if (zoom) {
      const mn = [0, 1, 2].map((i) => Math.min(...pts.map((p) => p[i])))
      const mx = [0, 1, 2].map((i) => Math.max(...pts.map((p) => p[i])))
      const pad = Math.max(...mx.map((v, i) => v - mn[i])) * 0.12
      lo = mn.map((v) => v - pad)
      dim = mx.map((v, i) => v + pad - lo[i])
    }
    const S = Math.min((VW - 90) / (dim[0] + dim[2] * KZ * COS), (VH - 70) / (dim[1] + dim[2] * KZ * SIN))
    const wPx = (dim[0] + dim[2] * KZ * COS) * S, hPx = (dim[1] + dim[2] * KZ * SIN) * S
    const ox = (VW - wPx) / 2, oy = (VH + hPx) / 2
    const P = (x, y, z) => [ox + (x - lo[0]) * S + (z - lo[2]) * S * KZ * COS, oy - (y - lo[1]) * S - (z - lo[2]) * S * KZ * SIN]
    const C = (i, j, k) => P(lo[0] + i * dim[0], lo[1] + j * dim[1], lo[2] + k * dim[2])
    const solid = [
      [C(0, 0, 0), C(1, 0, 0)], [C(0, 1, 0), C(1, 1, 0)], [C(0, 0, 0), C(0, 1, 0)], [C(1, 0, 0), C(1, 1, 0)],
      [C(0, 1, 0), C(0, 1, 1)], [C(1, 1, 0), C(1, 1, 1)], [C(0, 1, 1), C(1, 1, 1)], [C(1, 0, 0), C(1, 0, 1)], [C(1, 0, 1), C(1, 1, 1)],
    ]
    const hidden = [[C(0, 0, 1), C(1, 0, 1)], [C(0, 0, 1), C(0, 1, 1)], [C(0, 0, 0), C(0, 0, 1)]]
    // 눈금 막대: 상자 가로의 1/4 쯤 되는 보기 좋은 길이
    const want = dim[0] / 4
    const bar = [1, 0.5, 0.2, 0.1, 0.05, 0.02, 0.01].find((v) => v <= want) ?? 0.01
    return { xy: pts.map((p) => P(...p)), floor: pts.map((p) => P(p[0], lo[1], p[2])), solid, hidden, bar, barPx: bar * S, n: pts.length }
  }, [data, zoom])

  // pos 는 소수 자리까지 든 위치다. 점과 점 사이를 이어 그려서 느린 배속에서도 끊기지 않는다.
  const [pos, setPos] = useState(0)
  useEffect(() => {
    const step = data.dt / speed // 점 하나에 머무는 시간
    const total = g.n * step + HOLD
    const t0 = performance.now()
    let id
    const tick = (now) => {
      const t = (Math.max(0, now - t0) / 1000) % total // 첫 프레임의 now 는 t0 보다 이를 수 있다
      setPos(Math.min(g.n - 1, t / step))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [g, data, speed])

  const str = (arr) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const i = Math.floor(pos)
  const k = pos - i
  const mix = (arr) => (i + 1 < g.n ? [arr[i][0] + (arr[i + 1][0] - arr[i][0]) * k, arr[i][1] + (arr[i + 1][1] - arr[i][1]) * k] : arr[i])
  const head = mix(g.xy)
  const [cx, cy] = head
  const [fx, fy] = mix(g.floor)
  const edge = zoom ? { stroke: 'var(--ghost)', strokeWidth: 1.4 } : { stroke: 'var(--text)', strokeWidth: 2.2, strokeLinecap: 'round' }
  return (
    <svg className={className} viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={label}>
      {g.hidden.map(([a, b], k) => <line key={`h${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--ghost)" strokeWidth="1.2" strokeDasharray="5 5" />)}
      {g.solid.map(([a, b], k) => <line key={`s${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...edge} />)}
      {/* 지나온 길 전체는 옅게, 최근 1.6초는 진하게 */}
      <polyline points={str([...g.xy.slice(0, i + 1), head])} fill="none" stroke={color} strokeOpacity="0.28" strokeWidth="1.6" strokeLinejoin="round" />
      <polyline points={str([...g.xy.slice(Math.max(0, i - TRAIL), i + 1), head])} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      {/* 높이를 읽게 하는 바닥의 그림자와 내린 선 */}
      <line x1={cx} y1={cy} x2={fx} y2={fy} stroke="var(--ghost)" strokeWidth="1" strokeDasharray="3 4" />
      <ellipse cx={fx} cy={fy} rx="6" ry="2.6" fill="var(--ghost)" />
      <circle cx={cx} cy={cy} r="6" fill={color} />
      {zoom && (
        <g>
          <line x1={VW - 40 - g.barPx} x2={VW - 40} y1={VH - 18} y2={VH - 18} stroke="var(--muted)" strokeWidth="2" />
          <text x={VW - 40 - g.barPx / 2} y={VH - 26} textAnchor="middle" fontSize="16" fontWeight="600" fill="var(--sub)">{g.bar >= 1 ? `${g.bar} m` : `${Math.round(g.bar * 100)} cm`}</text>
        </g>
      )}
    </svg>
  )
}