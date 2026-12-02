import Frame from '../components/Frame'
import styles from './Slide04.module.css'

const steps = [
  { k: 'GPU', v: '개인 GPU, vast.ai 임대 GPU' },
  { k: 'GitHub', v: '에피소드 디렉토리 push' },
  { k: 'web viewer', v: '에피소드 재생' },
]

export default function Slide04() {
  return (
    <Frame title="실험과 web viewer">
      <div className={`ft-body ${styles.body}`}>
        <div className="ft-fig">
          <video className="ft-shot" src="/flytracker/viewer_full.mp4" aria-label="web viewer 에서 에피소드를 재생하는 화면" autoPlay muted loop playsInline />
        </div>
        <ol className={styles.flow}>
          {steps.map((s, i) => (
            <li key={s.k} className={styles.step} style={{ '--i': i }}>
              {i > 0 && <span className={styles.arrow} aria-hidden="true" />}
              <div className={styles.node}>
                <div className={styles.k}>{s.k}</div>
                <div className={styles.v}>{s.v}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  )
}