import Frame from '../components/Frame'
import Tex from '../components/Tex'
import styles from './Slide12.module.css'
import brain from '../assets/fly_brain.jpg'

// 초파리 세 종류의 관측(FlyTracker 요약 문서의 식)
const obs = String.raw`\begin{aligned}
\text{규칙 초파리}\quad & o_t = \Big[\ \underbrace{\rho}_{\text{포획기까지 거리 (1차원)}},\ \ \underbrace{\beta}_{\text{빔 접촉 (1차원)}}\ \Big]^{\top} \\[2ex]
\text{신경, 학습 초파리}\quad & o_t = \Big[\ \underbrace{\sigma}_{\text{시각 자극}},\ \ \underbrace{\mathbf{y}}_{\text{몸의 감각 (9차원)}}\ \Big]^{\top} \\[2ex]
& \mathbf{y} = \Big[\ \underbrace{\hat{\mathbf{u}} \times \mathbf{u}_0}_{\text{자세 오차 (3차원)}},\ \ \underbrace{\boldsymbol{\omega}_b}_{\text{몸의 각속도 (3차원)}},\ \ \underbrace{\hat{\mathbf{u}}}_{\text{추정 수직 방향 (3차원)}}\ \Big]^{\top}
\end{aligned}`

export default function Slide12() {
  return (
    <Frame title="초파리">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.eq}>
          <Tex tex={obs} size={1.05} />
        </div>
        <div className="ft-fig">
          <img className={styles.brain} src={brain} alt="초파리 뇌의 뉴런 연결 그림" />
        </div>
      </div>
    </Frame>
  )
}