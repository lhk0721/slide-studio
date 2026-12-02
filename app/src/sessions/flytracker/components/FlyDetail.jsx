import Frame from './Frame'
import FlightPath from './FlightPath'

// 초파리 한 종류를 다루는 장의 공통 배치: 왼쪽에 비행 궤적, 오른쪽에 항목 표, 아래에 참고 문헌.
// speed 는 궤적의 재생 배속이다(FlightPath 로 넘긴다).
export default function FlyDetail({ title, flight, zoom, speed, label, rows, refs }) {
  return (
    <Frame title={title}>
      <div className="ft-body ft-fly">
        <div className="ft-fly-main">
          <FlightPath className="ft-fly-path" data={flight} zoom={zoom} speed={speed} color="var(--accent)" label={label} />
          <dl className="ft-rows">
            {rows.map((r) => (
              <div key={r.k} className="ft-row">
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        {refs && (
          <ul className="ft-refs">
            {refs.map((r) => <li key={r}>{r}</li>)}
          </ul>
        )}
      </div>
    </Frame>
  )
}