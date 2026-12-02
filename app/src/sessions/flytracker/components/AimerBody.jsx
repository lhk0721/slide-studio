// 포획기 몸체 그림. web viewer 가 그리는 것과 같은 상자(가로 9cm, 높이 6cm, 깊이 7cm)에
// 레이저 발사구와, 포획기가 도는 두 방향(yaw, pitch)의 둥근 화살표를 그렸다.
// 시야각과 조준선은 뺐다. 투영은 RoomPlan 과 같다. 발사구의 모양은 설명용이고 viewer 에는 없다.
const W = 9, H = 6, D = 7
const S = 20, KZ = 0.6
const COS = Math.cos(Math.PI / 6), SIN = Math.sin(Math.PI / 6)
const OX = 70, OY = 170
const xy = (x, y, z) => [OX + x * S + z * S * KZ * COS, OY - y * S - z * S * KZ * SIN]
const face = (...pts) => pts.map((p) => xy(...p).join(',')).join(' ')

export default function AimerBody({ className, color }) {
  const [cx, cy] = xy(W / 2, H / 2, 0) // 앞면 가운데: 발사구 자리
  return (
    <svg className={className} viewBox="36 0 420 244" role="img" aria-label="포획기 몸체와 레이저 발사구, yaw 와 pitch 회전 방향">
      <defs>
        <marker id="ft-turn" markerWidth="14" markerHeight="14" refX="9" refY="7" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0,0 L14,7 L0,14 Z" fill={color} />
        </marker>
      </defs>
      <style>{`
        .ab-turn { fill: none; stroke-width: 3; stroke-linecap: round; }
        .ab-name { font-size: 18px; font-weight: 700; }
      `}</style>

      <polygon points={face([0, 0, 0], [W, 0, 0], [W, H, 0], [0, H, 0])} fill="#101820" />
      <polygon points={face([0, H, 0], [W, H, 0], [W, H, D], [0, H, D])} fill="#3a444e" />
      <polygon points={face([W, 0, 0], [W, 0, D], [W, H, D], [W, H, 0])} fill="#232c35" />

      {/* 레이저 발사구: 테, 렌즈, 빛이 나오는 점 */}
      <circle cx={cx} cy={cy} r="34" fill="#5a636d" />
      <circle cx={cx} cy={cy} r="26" fill="#0b1016" />
      <circle cx={cx} cy={cy} r="15" fill="#1d2630" />
      <circle cx={cx} cy={cy} r="5" fill="#e5484d" />

      {/* yaw: 세로축 둘레로 좌우 회전 */}
      <path d="M 62 180 A 142 30 0 0 0 330 176" className="ab-turn" stroke={color} markerEnd="url(#ft-turn)" />
      <text x="196" y="234" textAnchor="middle" className="ab-name" fill={color}>yaw ψ</text>

      {/* pitch: 가로축 둘레로 위아래 회전 */}
      <path d="M 344 158 A 46 78 0 0 0 346 24" className="ab-turn" stroke={color} markerEnd="url(#ft-turn)" />
      <text x="398" y="98" className="ab-name" fill={color}>pitch θ</text>
    </svg>
  )
}