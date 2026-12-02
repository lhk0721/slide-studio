import Frame from '../components/Frame'
import Tex from '../components/Tex'
import styles from './Slide09.module.css'
import rule from '../assets/aim-rule.svg'

const eq = String.raw`\begin{aligned}
\text{버전 1 \textasciitilde{} 3}\quad & u = \underbrace{k\,e}_{\text{feedback}} \\[3.5ex]
\text{버전 4부터}\quad & u = \underbrace{\omega_{\text{초파리}}}_{\text{feedforward}} + \underbrace{k\,e}_{\text{feedback}}
\end{aligned}`

export default function Slide09() {
  return (
    <Frame title="'기본값 + 보정' 구조로 해결">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.eq}>
          <Tex tex={eq} size={1.5} />
        </div>
        <div className="ft-fig fill">
          <img src={rule} alt="조준 오차에 따른 포획기의 각속도. feedback 은 2도, feedforward 를 붙이면 0도에서 초파리 방향의 각속도와 같아진다" />
        </div>
      </div>
    </Frame>
  )
}