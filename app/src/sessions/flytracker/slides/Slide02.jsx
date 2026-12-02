import Frame from '../components/Frame'
import Tex from '../components/Tex'
import styles from './Slide02.module.css'
import RoomPlan from '../components/RoomPlan'
import fly from '../assets/fly_closeup.png'
import AimerBody from '../components/AimerBody'

// 상태 벡터(FlyTracker 요약 문서의 식). 색은 각 agent 의 관측을 만드는 state variable 이다.
// 포획기: 보이는 초파리(위치에서 계산), 자신의 각도와 각속도, 발사의 남은 시간.
// 초파리: 포획기까지 거리.
const A = '#0072B2' // 포획기 관측
const F = '#971B2F' // 초파리 관측
const state = String.raw`s_t = \Big[\ \underbrace{\textcolor{${A}}{\mathbf{p}_f},\ \mathbf{d}_f,\ v_f,\ v^{*},\ \ell,\ \mathbf{c},\ \kappa,\ \textcolor{${F}}{\rho_{t-1}},\ \tau_r,\ \tau_c,\ \tau_b}_{\text{초파리 (22차원)}},\ \ \underbrace{\textcolor{${A}}{\psi,\ \theta,\ \omega_\psi,\ \omega_\theta}}_{\text{포획기 (4차원)}},\ \ \underbrace{\textcolor{${A}}{\tau_s},\ h,\ \eta}_{\text{레이저 (3차원)}},\ \ \underbrace{\mathbf{a}_{t-1}}_{\text{직전 행동 (3차원)}},\ \ \underbrace{t}_{\text{경과 시간 (1차원)}}\ \Big]^{\top}`

export default function Slide02() {
  return (
    <Frame title="환경">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.top}>
          <div className={styles.room}>
            <RoomPlan className={styles.plan} aimerColor={A} flyColor={F} />
          </div>
          <div className={styles.agents}>
            <div className={styles.agent}>
              <div className={styles.name}>초파리</div>
              <img className={styles.tile} src={fly} alt="배경을 지운 초파리" />
            </div>
            <div className={styles.agent}>
              <div className={styles.name}>포획기</div>
              <AimerBody className={styles.tile} color={A} />
            </div>
          </div>
        </div>
        <div className={styles.state}>
          <Tex tex={state} size={1.02} />
          <div className={styles.legend}>
            <span><i style={{ background: F }} />초파리의 관측</span>
            <span><i style={{ background: A }} />포획기의 관측</span>
          </div>
        </div>
      </div>
    </Frame>
  )
}