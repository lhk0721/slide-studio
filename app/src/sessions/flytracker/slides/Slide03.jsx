import Frame from '../components/Frame'
import styles from './Slide03.module.css'

// 원고 주인이 준 다이어그램을 줄인 것. 바깥 고리는 환경 버전, 안쪽은 두 agent 의 게임이다.
// 한쪽의 전략을 고정하면 다른 쪽이 푸는 문제는 POMDP 가 되고, 그 안에서 best response 쪽으로 학습한다.
const sides = [
  {
    key: 'aimer', fixed: '초파리 전략 고정',
    steps: [
      { k: '포획기의 POMDP' },
      { k: 'SAC', v: 'best response 쪽으로 학습' },
      { k: '포획기 v2' },
    ],
  },
  {
    key: 'fly', fixed: '포획기 전략 고정',
    steps: [
      { k: '초파리의 POMDP' },
      { k: '진화 전략', v: 'best response 쪽으로 학습' },
      { k: '학습 초파리', v: '개발 중' },
    ],
  },
]

export default function Slide03() {
  return (
    <Frame title="초파리와 포획기의 Markov game">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.outer}>
          <div className={styles.outerName}>환경 버전 1 ~ 7</div>
          <div className={styles.game}>
            <div className={styles.gameName}>부분 관측 Markov 게임을 위한 부분 관측 MDP</div>
            <div className={styles.cols}>
              {sides.map((side) => (
                <div key={side.key} className={`${styles.col} ${styles[side.key]}`}>
                  <div className={styles.fixed}>{side.fixed}</div>
                  {side.steps.map((st, i) => (
                    <div key={st.k} className={styles.step}>
                      {i > 0 && <span className={styles.arrow} aria-hidden="true" />}
                      <div className={styles.node}>
                        <span className={styles.k}>{st.k}</span>
                        {st.v && <span className={styles.v}>{st.v}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              {/* 두 POMDP 는 서로의 전략에 달려 있다 */}
              <span className={styles.link} aria-hidden="true">⇄</span>
            </div>
            <div className={styles.foot}>번갈아 반복하면 iterated best response · 지금까지 양쪽 한 번씩</div>
          </div>
        </div>
      </div>
    </Frame>
  )
}