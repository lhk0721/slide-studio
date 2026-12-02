import katex from 'katex'
import 'katex/dist/katex.min.css'

// KaTeX 로 그린 수식 한 덩어리. size 는 수식 글자 크기(rem).
export default function Tex({ tex, size = 1.2, className = '' }) {
  const html = katex.renderToString(tex, { displayMode: true, throwOnError: false, trust: true })
  return <div className={`ft-math ${className}`} style={{ fontSize: `${size}rem` }} dangerouslySetInnerHTML={{ __html: html }} />
}