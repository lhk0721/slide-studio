import FlyDetail from '../components/FlyDetail'
import flight from '../assets/data/flight_learned.json'

const rows = [
  { k: '학습 대상', v: '연결 세기에 곱하는 배율 81개, 범위 0.5~2배\n연결 구조는 그대로' },
  { k: '학습 방법', v: '진화 전략(ES) 16세대\n배율을 올린 후보와 내린 후보의 점수 비교' },
  { k: '점수', v: '긴 생존 시간, 적은 경계 보정과 속도 경고' },
  { k: '생존', v: '평균 생존 시간 6.59초 → 8.19초\n포획 12회 중 8회 → 5회' },
  { k: '판정', v: '자유비행 품질 검사 탈락, 개발 중\n바닥 경계 보정 0회 → 66회' },
]
const refs = [
  '진화 전략 · Salimans et al. (2017), Evolution Strategies as a Scalable Alternative to Reinforcement Learning',
  '생존과 포획 수치 · FlyTracker 자체 시뮬레이션',
]

export default function Slide15() {
  return <FlyDetail title="학습 초파리" flight={flight} speed={2} label="학습 초파리의 10초 자유비행 궤적. 벽 가까이에서 바닥에 거듭 닿는다" rows={rows} refs={refs} />
}