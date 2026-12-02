import styles from './Slide01.module.css'

export default function Slide01() {
  return (
    <div className={styles.slide}>
      <div className={styles.main}>
        발전하는 환경 속<br />초파리와 포획기의 적대적 학습
      </div>
      <div className={styles.rule} />
      <div className={styles.sub}>FlyTracker</div>
    </div>
  )
}