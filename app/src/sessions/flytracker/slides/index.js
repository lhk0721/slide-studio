import '../tokens.css' // deck design tokens, scoped to [data-theme="flytracker"]
import '../deck.css'   // session layout helpers (ft- prefix)
import Slide01 from './Slide01'
import Slide02 from './Slide02'
import Slide03 from './Slide03'
import Slide04 from './Slide04'
import Slide05 from './Slide05'
import Slide06 from './Slide06'
import Slide07 from './Slide07'
import Slide08 from './Slide08'
import Slide09 from './Slide09'
import Slide10 from './Slide10'
import Slide11 from './Slide11'
import Slide12 from './Slide12'
import Slide13 from './Slide13'
import Slide14 from './Slide14'
import Slide15 from './Slide15'
import Slide16 from './Slide16'

// ─────────────────────────────────────────────────────────────
//  SLIDE META — graduation-review 와 같은 schema.
//  장 구성과 발표 대본의 원고는 FlyTracker 저장소
//  `docs/issues/docs/114-docs-slides-outline/slides-outline.md`.
//  대본은 원고에만 있다. 여기 notes 에 옮기지 않는다.
// ─────────────────────────────────────────────────────────────
const slides = [
  {
    id: 1, title: '주제', component: Slide01,
    group: '도입', role: '표지',
    message: '발전하는 환경 속 초파리와 포획기의 적대적 학습',
    visual: '제목만',
  },
  {
    id: 2, title: '환경', component: Slide02,
    group: '환경', role: '환경과 두 agent',
    message: '한 환경, 두 agent(초파리와 포획기), 각자의 부분 관측',
    visual: '방 사진 | 초파리 확대 사진, 포획기 사진 | 상태 벡터(관측하는 부분에 색)',
  },
  {
    id: 3, title: '초파리와 포획기의 Markov game', component: Slide03,
    group: '환경', role: '문제의 틀',
    message: '한쪽 전략을 고정하면 상대의 POMDP, 양쪽을 한 번씩 학습',
    visual: '환경 버전 고리 안의 게임, 포획기 쪽(SAC)과 초파리 쪽(진화 전략) 두 줄기',
  },
  {
    id: 4, title: '실험과 web viewer', component: Slide04,
    group: '환경', role: '실험 흐름',
    message: 'GPU 에서 실험, GitHub 에 push, web viewer 로 확인',
    visual: 'web viewer 화면 캡처 | GPU → GitHub → web viewer 흐름',
  },
  {
    id: 5, title: '포획기', component: Slide05,
    group: '포획기', role: '개요',
    message: '연속 행동 3차원, 부분 관측 18차원',
    visual: '연속 행동 그래프, 행동 벡터, 관측 벡터',
  },
  {
    id: 6, title: 'SAC', component: Slide06,
    group: '포획기', role: '알고리즘',
    message: '다섯 신경망: actor, critic 둘, target network 둘',
    visual: 'SAC 구성도',
  },
  {
    id: 7, title: '포획기의 변천', component: Slide07,
    group: '포획기', role: '변천사',
    message: '탐색, 조준, 발사를 규칙과 모델 중 어느 쪽이 맡았는가',
    visual: '포획기의 변천 그림',
  },
  {
    id: 8, title: '첫 번째 난관', component: Slide08,
    group: '난관', role: '레이저 조건의 실패',
    message: '산탄에서 레이저로 바꾸자 바닥으로 떨어진 포획률',
    visual: '변천 그림(포획기 v0, 환경 버전 1 ~ 4 에 동그라미) | 환경 버전 3 첫 SAC 모델의 viewer 화면(확대 40배)',
  },
  {
    id: 9, title: "'기본값 + 보정' 구조로 해결", component: Slide09,
    group: '난관', role: '첫 번째 해결',
    message: 'feedback 에 feedforward 를 더한 조준 규칙',
    visual: '두 규칙의 식 | 조준 오차에 따른 포획기의 각속도 그래프',
  },
  {
    id: 10, title: '두 번째 난관', component: Slide10,
    group: '난관', role: '조준 학습의 한계',
    message: '탐색에 이어 조준까지 학습, 기대에 못 미친 성능',
    visual: '변천 그림(환경 버전 5 ~ 6 에 동그라미) | viewer 화면',
  },
  {
    id: 11, title: '각가속도 행동으로 해결', component: Slide11,
    group: '난관', role: '두 번째 해결',
    message: '직전 속도를 이어받고 행동으로 가속도만 내는 방식',
    visual: 'viewer 화면(명중 중인 에피소드)',
  },
  {
    id: 12, title: '초파리', component: Slide12,
    group: '초파리', role: '개요',
    message: '규칙 초파리, 신경 초파리, 학습 초파리 세 종류와 각자의 관측',
    visual: '초파리의 관측 벡터 | 초파리 뇌의 뉴런 연결 그림',
  },
  {
    id: 13, title: '규칙 초파리', component: Slide13,
    group: '초파리', role: '규칙으로 만든 비행과 회피',
    message: '직선 구간과 급선회의 반복, 거리와 빔 접촉에 따른 회피',
    visual: '10초 비행 궤적(확대) | 조건 표 | 참고 문헌',
  },
  {
    id: 14, title: '신경 초파리', component: Slide14,
    group: '초파리', role: '신경 회로가 만드는 비행',
    message: '뉴런 547개와 연결 16,344개의 발화로 정해지는 날갯짓',
    visual: '10초 자유비행 궤적 | 항목 표 | 참고 문헌',
  },
  {
    id: 15, title: '학습 초파리', component: Slide15,
    group: '초파리', role: '진화 전략으로 학습한 연결 세기',
    message: '생존 시간은 늘었지만 바닥에 붙어 아직 개발 중',
    visual: '10초 자유비행 궤적(바닥에 거듭 닿음) | 항목 표 | 참고 문헌',
  },
  {
    id: 16, title: '세 초파리의 한계', component: Slide16,
    group: '초파리', role: '한계',
    message: '규칙과 신경 비행에 든 가정, 학습 뒤에 관찰된 비행 문제',
    visual: '세 초파리의 한계 표',
  },
]

export default slides