import Frame from '../components/Frame'
import Tex from '../components/Tex'
import styles from './Slide05.module.css'
import ActionPlot from '../components/ActionPlot'

const act = String.raw`a_t = \Big[\ \underbrace{u_\psi,\ u_\theta}_{\text{회전 (2차원)}},\ \ \underbrace{u_f}_{\text{발사 (1차원)}}\ \Big]^{\top},\qquad u_\psi,\ u_\theta,\ u_f \in [-1,\ 1]`
const obs = String.raw`o_t = \Big[\ \underbrace{b,\ \mathbf{c},\ r,\ \mathbf{e}}_{\text{지금 보이는 초파리 (6차원)}},\ \ \underbrace{\mathbf{w},\ \mathbf{l},\ \tau_m}_{\text{기억 장치의 값 (6차원)}},\ \ \underbrace{\sin\psi,\ \cos\psi,\ \theta,\ \omega_\psi,\ \omega_\theta,\ \tau_s}_{\text{포획기 상태 (6차원)}}\ \Big]^{\top} \in \mathbb{R}^{18}`

export default function Slide05() {
  return (
    <Frame title="포획기">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.plots}>
          <ActionPlot kind="discrete" title="이산 행동" className={styles.plot} />
          <ActionPlot kind="continuous" title="연속 행동(정규화)" className={styles.plot} />
        </div>
        <Tex tex={act} size={1.25} />
        <Tex tex={obs} size={1.25} />
      </div>
    </Frame>
  )
}