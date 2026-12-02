import styles from './Slide07.module.css'
import history from '../assets/aimer-history.svg'

export default function Slide07() {
  return (
    <div className="ft-split">
      <div className="ft-split-fig">
        <img src={history} alt="포획기 v0, v1, v2 의 탐색, 조준, 발사를 환경 버전마다 규칙과 모델 중 어느 쪽이 맡았는지" />
      </div>
      <div className="ft-split-side">
        <div className="ft-split-title">포획기의 변천</div>
        <ul className={styles.jobs}>
          <li>탐색</li>
          <li>조준</li>
          <li>발사</li>
        </ul>
      </div>
    </div>
  )
}