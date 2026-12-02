# [FEATURE] FlyTracker 발표 덱(flytracker 세션)
Parent: #35

## Document Relations
- Issue: #35
- Branch: `35-feature-flytracker-deck` (base `origin/main` `016edb9`)
- Session doc: `docs/sessions/flytracker/README.md`
- Code: `app/src/sessions/flytracker/`
- 원고: FlyTracker 저장소 `docs/issues/docs/114-docs-slides-outline/slides-outline.md`(장 구성과 발표 대본)

## Summary
FlyTracker(초파리와 포획기의 강화학습) 발표 7분용 덱을 `flytracker` 세션으로 만든다. 디자인 시스템은 `graduation-review` 세션의 것(토큰, `shared.css` 헤더, 1280×720 프레임)을 그대로 가져온다. 원고의 16장을 만든다(처음 요청은 1~10장, 같은 날 3장이 끼어들고 초파리 12~16장이 더해졌다).

## Goal
- 16장이 `/flytracker/<n>` 에서 렌더된다.
- 장마다 `npm run shot` 캡처를 자가검수 체크리스트로 본다.

## Scope
- `app/src/sessions/flytracker/tokens.css`: `graduation-review/tokens.css` 복제, selector 만 `[data-theme="flytracker"]`.
- `app/src/sessions/flytracker/deck.css`, `components/`: 이 세션의 공통 배치. class 는 `ft-` 접두.
- `app/src/sessions/flytracker/slides/`: `index.js` 메타 16개, `Slide01`~`Slide16`.
- `app/src/sessions/flytracker/assets/`: FlyTracker 문서의 그림, 초파리 사진, 비행 궤적 자료.
- `app/public/flytracker/`: web viewer 화면을 찍어 이은 영상 넷.
- `app/src/sessions/index.js` 등록, `docs/sessions/README.md` 행, `docs/sessions/flytracker/README.md`.

## Out Of Scope
- 발표 대본. 원고에서 사용자가 다듬는다.

## Done Criteria
- [x] 16장 렌더, 장마다 캡처 자가검수.
- [x] 세션 추적 문서, 레지스트리, 이 문서 갱신.

## 원고의 규칙
- figcaption, caption 을 쓰지 않는다.
- 애플 스타일. 글은 되도록 뺀다.
- 글은 명사형으로만 쓴다.
- 발표 대본의 설명 글은 슬라이드에 넣지 않는다.

---

## Work Log

### feat: flytracker 세션, graduation-review 디자인 시스템으로 발표 덱 16장 (#35)

> FlyTracker 발표 7분용 덱의 세션을 만들고, graduation-review 의 토큰과 헤더를 가져와 원고의 16장을 쓴다.

#### Changes
- `app/src/sessions/flytracker/tokens.css`: `graduation-review/tokens.css` 복제, selector 만 `[data-theme="flytracker"]`.
- `app/src/sessions/flytracker/deck.css`: 이 세션의 공통 배치. `ft-` 접두 class(본문, 그림, 화면 캡처와 영상, 세로로 긴 그림과 제목의 split 배치, 그림 위 표시 테두리, 수식, 항목 표, 초파리 장 배치, 참고 문헌).
- `app/src/sessions/flytracker/components/`: `Frame`(제목 한 줄 헤더), `Tex`(KaTeX 수식), `RoomPlan`(공간 설계도), `AimerBody`(포획기 몸체와 레이저 발사구, yaw·pitch 화살표), `ActionPlot`(이산·연속 행동 그래프), `FlightPath`(비행 궤적을 공간 안에 그려 움직임, 배속과 확대), `FlyDetail`(초파리 장의 공통 배치).
- `app/src/sessions/flytracker/slides/`: `index.js` 메타 16개, `Slide01`~`Slide16` 과 module.css. 1 주제, 2 환경, 3 초파리와 포획기의 Markov game, 4 실험과 web viewer, 5 포획기, 6 SAC, 7 포획기의 변천, 8 첫 번째 난관, 9 '기본값 + 보정' 구조로 해결, 10 두 번째 난관, 11 각가속도 행동으로 해결, 12 초파리, 13 규칙 초파리, 14 신경 초파리, 15 학습 초파리, 16 세 초파리의 한계.
- `app/src/sessions/flytracker/assets/`: 그림 SVG 셋(`sac-parts`, `aimer-history`, `aim-rule`), 배경을 지운 초파리 사진, 초파리 뇌 그림, 비행 궤적 자료 셋(`data/flight_*.json`).
- `app/public/flytracker/`: web viewer 를 프레임마다 찍어 25fps 로 이은 mp4 넷(4, 8, 10, 11장). 합계 1.8MB.
- `app/src/sessions/index.js` 등록, `docs/sessions/README.md` 행, `docs/sessions/flytracker/README.md`(장 구성, 문구 규칙, 자산을 만든 방법).

#### Verification
- `npm run shot flytracker/<n>` 으로 16장을 캡처해 자가검수 체크리스트(정렬, 가독성, 프레임, 줄바꿈)를 봤다. 캡처에서 고친 것: 2장 사진 잘림, 7·8·10장 표시 테두리가 글자를 가로지름, 8·10장 viewer 화면의 확대 화면이 작음, 9장 수식의 물결표 누락, SVG 그림이 제 크기로 작게 나옴, 16장 칸 높이 불일치.
- `npm run build` 통과.
- 13~15장 궤적의 재생 배속은 떠 있는 화면에서 1초에 나아가는 점의 수로 쟀다(0.30배, 1.98배, 1.99배). 처음에는 dev server 가 `FlyDetail.jsx` 의 변경을 읽지 못해 배속이 전달되지 않았고, 파일을 다시 저장한 뒤 측정으로 확인했다.
- 영상 넷은 ffmpeg 로 중간 프레임을 뽑아 화면을 확인했다.

#### Notes
- 6장 actor 와 critic 의 식은 SAC 의 표준 꼴로 적었고 FlyTracker 코드와 대조하지 않았다.
- 2장 상태 벡터의 색칠 대상과 13장 규칙 초파리의 수치 출처는 세션 문서의 Notes 와 자산 메모에 적었다.
- 발표용 pptx 는 `export/` 에 만들었고 저장소에 넣지 않았다.
---

## Management Notes

### Follow-up Candidates

### Notes

### References
- FlyTracker 저장소 `docs/issues/docs/106-docs-env-aimer-work-summary/`(그림과 수식의 출처)
- web viewer: https://flytracker-ewk.pages.dev
