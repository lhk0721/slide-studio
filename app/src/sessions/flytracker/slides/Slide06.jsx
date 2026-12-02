import Frame from '../components/Frame'
import Tex from '../components/Tex'
import styles from './Slide06.module.css'
import sac from '../assets/sac-parts.svg'

// 구성도 위에 얹는 식. 자리는 그림(sac-parts.svg) 안의 상자에 맞춘 % 다. 요소마다 아래에 뜻을 적는다.
// actor: 관측에서 평균과 표준편차를 내고, 거기서 뽑은 값을 tanh 로 -1 ~ 1 에 넣은 행동
const actor = String.raw`\underbrace{a}_{\text{행동}} = \tanh\!\big(\underbrace{\mu(o)}_{\text{평균}} + \underbrace{\sigma(o)}_{\text{표준편차}}\,\underbrace{\varepsilon}_{\text{잡음}}\big),\quad \varepsilon \sim \mathcal{N}(0, I)`
// critic: 관측과 행동의 Q값
const critic = String.raw`\underbrace{Q_1(o, a)}_{\text{critic 1의 Q값}},\quad \underbrace{Q_2(o, a)}_{\text{critic 2의 Q값}}`
// critic 의 목표값
const target = String.raw`\underbrace{y}_{\text{목표값}} = \underbrace{r}_{\text{보상}} + \underbrace{\gamma}_{\text{할인율}}\,\underbrace{(1 - d)}_{\text{종료면 0}}\cdot\Big(\underbrace{\min Q_{\text{targ}}(o', a')}_{\text{target network 둘 중 작은 Q값}} - \underbrace{\alpha}_{\text{엔트로피 가중치}} \cdot \underbrace{\log \pi(a' \mid o')}_{\text{다음 행동의 log 확률}}\Big)`
export default function Slide06() {
  return (
    <Frame title="SAC">
      <div className={`ft-body ${styles.body}`}>
        <div className={styles.fig}>
          <img src={sac} alt="SAC 의 다섯 신경망: actor, critic 둘, target network 둘과 환경, replay buffer" />
          <div className={styles.actor}><Tex tex={actor} size={1.1} /></div>
          <div className={styles.critic}><Tex tex={critic} size={1.1} /></div>
          <div className={styles.target}><Tex tex={target} size={1.1} /></div>
        </div>
      </div>
    </Frame>
  )
}