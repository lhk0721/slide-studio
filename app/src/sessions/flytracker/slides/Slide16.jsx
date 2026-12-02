import Frame from '../components/Frame'
import styles from './Slide16.module.css'

// 초파리 슬라이드 PDF(v9) 5쪽의 글을 명사형으로 줄인 것. 세 초파리를 세 열로 나란히 둔다.
const cols = [
  { k: '규칙 초파리', v: ['관찰된 비행 패턴을 옮긴 규칙', '시각 자극의 감지 과정 미계산', '1.6배 가속과 지속 시간은 모델의 가정'] },
  { k: '신경 초파리', v: ['뇌의 일부 회로만 사용', '입력 세기와 근육·날개 변환은 모델의 가정', '실제 날갯짓·자세·도피 지연 재현의 근거 부족'] },
  { k: '학습 초파리', v: ['자유비행 6회 중 한 조건에서\n바닥 경계 보정 0회 → 66회', '경계 벌점 0.00165,\n최대 생존 점수 1에 비해 작은 값', '생존은 포획기 하나, 12회 측정'] },
]

export default function Slide16() {
  return (
    <Frame title="세 초파리의 한계">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.cols}>
          {cols.map((c) => (
            <section key={c.k} className={styles.col}>
              <h3 className={styles.name}>{c.k}</h3>
              <ul className={styles.items}>
                {c.v.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <ul className="ft-refs">
          <li>실제 날갯짓 · Fry et al. (2003), The Aerodynamics of Free-Flight Maneuvers in Drosophila</li>
          <li>경계 보정 횟수와 벌점 · FlyTracker 자체 시뮬레이션</li>
        </ul>
      </div>
    </Frame>
  )
}