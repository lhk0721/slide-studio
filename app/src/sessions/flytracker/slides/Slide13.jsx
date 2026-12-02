import FlyDetail from '../components/FlyDetail'
import flight from '../assets/data/flight_rule.json'

const rows = [
  { k: '직선 구간', v: '길이 0.01~2 m, 짧은 구간이 잦은 거듭제곱 분포\n평균 속도 약 0.3 m/s' },
  { k: '급선회', v: '구간 끝마다 평균 93° 선회, 평균 0.049초\n위아래 방향에도 작은 변화' },
  { k: '위협 판단', v: '포획기 1 m 안에서 거리 급감, 또는 0.35 m 이내\n발사 중인 빔 접촉' },
  { k: '회피', v: '0.06초 지연 뒤 방향 전환\n0.3초 동안 속력 1.6배' },
]
const refs = [
  '비행 구간 · Reynolds & Frye (2007), Free-Flight Odor Tracking in Drosophila Is Consistent with an Optimal Intermittent Scale-Free Search',
  '급선회 · Muijres et al. (2015), Body saccades of Drosophila consist of stereotyped banked turns',
]

export default function Slide13() {
  return <FlyDetail title="규칙 초파리" flight={flight} zoom speed={0.3} label="규칙 초파리의 10초 비행 궤적. 짧은 직선 구간과 급선회의 반복" rows={rows} refs={refs} />
}