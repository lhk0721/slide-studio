// graduation-review 의 Frame 과 같은 헤더(제목 한 줄과 가는 선). 이 덱은 부제와 결론 띠를 쓰지 않는다.
export default function Frame({ title, children }) {
  return (
    <div className="ft-slide">
      <div className="s-hd">
        <h2 className="s-hd-title">{title}</h2>
      </div>
      <div className="s-rule" />
      {children}
    </div>
  )
}