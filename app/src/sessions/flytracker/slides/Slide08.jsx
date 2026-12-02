import history from '../assets/aimer-history.svg'

export default function Slide08() {
  return (
    <div className="ft-split">
      <div className="ft-split-fig">
        <img src={history} alt="포획기의 변천. 포획기 v0 의 환경 버전 1 에서 4 까지에 동그라미" />
        {/* 포획기 v0 열, 환경 버전 1 ~ 4 */}
        <div className="ft-mark" style={{ left: '22.5%', top: '1.2%', width: '25%', height: '42.8%' }} />
      </div>
      <div className="ft-split-side">
        <div className="ft-split-title">첫 번째 난관</div>
        <video className="ft-shot" src="/flytracker/run_laser_first_sac.mp4" aria-label="환경 버전 3 의 첫 SAC 모델. 확대 화면에서 빔이 초파리를 벗어나 있다" style={{ width: '100%' }} autoPlay muted loop playsInline />
      </div>
    </div>
  )
}