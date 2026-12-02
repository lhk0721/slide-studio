import history from '../assets/aimer-history.svg'

export default function Slide10() {
  return (
    <div className="ft-split">
      <div className="ft-split-fig">
        <img src={history} alt="포획기의 변천. 환경 버전 5 와 6 에 동그라미" />
        {/* 환경 버전 5 ~ 6, 세 열 전체 */}
        <div className="ft-mark" style={{ left: '22.5%', top: '43.2%', width: '76%', height: '32.5%' }} />
      </div>
      <div className="ft-split-side">
        <div className="ft-split-title">두 번째 난관</div>
        <video className="ft-shot" src="/flytracker/run_beam_assist_neural.mp4" aria-label="탐색에 이어 조준까지 학습한 모델. 확대 화면에서 빔이 초파리 옆을 지난다" style={{ width: '100%' }} autoPlay muted loop playsInline />
      </div>
    </div>
  )
}