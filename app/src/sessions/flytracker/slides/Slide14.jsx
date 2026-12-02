import FlyDetail from '../components/FlyDetail'
import flight from '../assets/data/flight_neural.json'

const rows = [
  { k: '신경 회로', v: 'FlyWire 뇌 연결 자료의 뉴런 547개, 연결 16,344개' },
  { k: '날갯짓', v: 'DNg02 입력 뉴런에 지속 신호\nDNg02 발화로 좌우 날갯짓 크기 결정' },
  { k: '높이 유지', v: '위아래 속도와 바닥·천장 거리로 수직 시야 변화 근사\n하강이 빠를수록 날개 힘 증가' },
  { k: '자세 안정화', v: '평형곤의 회전 속도 신호로 날개 힘과 회전력 조절' },
  { k: '선회', v: '약한 배경 신호와 옆벽 접근 속도' },
  { k: '도피', v: '조준선 2.5° 이내 0.12초 누적 시 0.25초 동안 커지는 가상 원반' },
]
const refs = [
  '뇌 연결 자료 · Dorkenwald et al. (2024), Neuronal wiring diagram of an adult brain',
  '회로 계산 · Shiu et al. (2024), A Drosophila computational brain model reveals sensorimotor processing',
  '접근 자극 감지 · Klapoetke et al. (2017), Ultra-selective looming detection from radial motion opponency',
]

export default function Slide14() {
  return <FlyDetail title="신경 초파리" flight={flight} speed={2} label="신경 초파리의 10초 자유비행 궤적" rows={rows} refs={refs} />
}