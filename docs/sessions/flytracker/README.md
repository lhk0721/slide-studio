# Session: flytracker(FlyTracker 발표 덱)

## Document Relations

- Parent index: `docs/sessions/README.md`
- Code: `app/src/sessions/flytracker/`
- Route: `/flytracker/1`
- Work log: `docs/issues/feature/35-feature-flytracker-deck.md`
- 원고: FlyTracker 저장소 `docs/issues/docs/114-docs-slides-outline/slides-outline.md`

## Summary

FlyTracker(초파리와 포획기의 강화학습) 발표 7분에 쓰는 덱이다. 디자인 시스템은 `graduation-review` 세션의 것을 그대로 쓴다. 원고의 16장이다. 발표 대본은 원고에만 있고 이 저장소에는 옮기지 않는다.

## 슬라이드 구성 (16)

| # | 제목 | 그림 | 상태 |
| --- | --- | --- | --- |
| 1 | 주제 | 없음 | 작성 |
| 2 | 환경 | 공간 설계도, 초파리 사진, 포획기 그림, 상태 벡터 | 작성 |
| 3 | 초파리와 포획기의 Markov game | 환경 버전 고리 안의 게임, 포획기 쪽과 초파리 쪽 두 줄기 | 작성 |
| 4 | 실험과 web viewer | web viewer 영상, 실험 흐름 | 작성 |
| 5 | 포획기 | 이산 행동과 연속 행동 그래프, 행동 벡터, 관측 벡터 | 작성 |
| 6 | SAC | SAC 구성도 | 작성 |
| 7 | 포획기의 변천 | 변천 그림 | 작성 |
| 8 | 첫 번째 난관 | 변천 그림(포획기 v0, 환경 버전 1 ~ 4 표시), viewer 영상 | 작성 |
| 9 | '기본값 + 보정' 구조로 해결 | 두 규칙의 식, 각속도 그래프 | 작성 |
| 10 | 두 번째 난관 | 변천 그림(환경 버전 5 ~ 6 표시), viewer 영상 | 작성 |
| 11 | 각가속도 행동으로 해결 | viewer 영상 | 작성 |
| 12 | 초파리 | 초파리의 관측 벡터, 초파리 뇌의 뉴런 연결 그림 | 작성 |
| 13 | 규칙 초파리 | 10초 비행 궤적(확대), 조건 표, 참고 문헌 | 작성 |
| 14 | 신경 초파리 | 10초 자유비행 궤적, 항목 표, 참고 문헌 | 작성 |
| 15 | 학습 초파리 | 10초 자유비행 궤적, 항목 표, 참고 문헌 | 작성 |
| 16 | 세 초파리의 한계 | 한계 표 | 작성 |

3장은 원고 주인이 준 다이어그램을 줄인 것이다. 13~16장의 표는 원고 주인이 준 초파리 슬라이드 PDF(v9)의 글을 명사형으로 줄였고, 규칙 초파리의 수치는 FlyTracker 요약 문서의 규칙 초파리 표에서 가져왔다.
> 슬라이드 순서의 source of truth 는 `app/src/sessions/flytracker/slides/index.js`.

## 문구 규칙

원고가 정한 규칙이다.

- 그림 아래 캡션을 쓰지 않는다.
- 글은 되도록 빼고, 쓰는 글은 명사형이다.
- 발표 대본의 설명 글은 슬라이드에 넣지 않는다.

## 자산 메모

- 그림 SVG 셋(`sac-parts`, `aimer-history`, `aim-rule`): FlyTracker 저장소 `docs/issues/docs/106-docs-env-aimer-work-summary/figures/` 의 것이다. 다시 만드는 명령은 그쪽 `make_figures.py` 다. `aimer-history.svg` 만 환경 버전 7 의 설명을 「빔에 놀라 달아나는 초파리」로 바꿔 다시 그렸다(그쪽 스크립트의 사본에서 그 한 줄만 고침, 원본 스크립트는 그대로다).
- `fly_brain.jpg`: 같은 폴더의 `fly-brain.png` 를 잘라 줄인 것이다.
- `assets/data/flight_*.json`: web viewer 의 에피소드에서 초파리 위치만 뽑아 0.04초 간격으로 줄인 것이다. 규칙 초파리는 `2026-11-15_220345_sac-fs1-s0-v3` 에피소드 5, 신경 초파리는 `2026-11-25_132029_issue59-free-calibrated` 에피소드 1, 학습 초파리는 `2026-11-25_132716_issue59-boundary-final` 에피소드 1 이다. `components/FlightPath.jsx` 가 이 궤적을 공간 안에 그려 움직인다. 규칙 초파리는 10초 동안 지난 범위가 좁아 그 범위만 확대해 그린다.
- 2장 공간 설계도(`components/RoomPlan.jsx`)와 포획기 그림(`components/AimerBody.jsx`), 5장 행동 그래프(`components/ActionPlot.jsx`)는 JSX 의 SVG 로 직접 그린다. 포획기 그림의 레이저 발사구는 설명용이고 viewer 에는 없다. 공간 치수는 FlyTracker 요약 문서의 환경 parameter 표(버전 7) 값이다.
- 영상 넷은 `app/public/flytracker/` 에 있다. web viewer(https://flytracker-ewk.pages.dev)를 headless Chrome 으로 열어 재생을 멈추고, 0.04초씩 옮기며 화면을 찍어 25fps 로 이었다. 끝에 마지막 프레임을 1.2초 붙였다. 자동 재생, 반복, 무음이고 PNG 내보내기에는 첫 프레임이 남는다.

| 파일 | 실행과 에피소드 | 길이 | 비고 |
| --- | --- | --- | --- |
| `viewer_full.mp4` | `2026-11-18_000038_rule-sac-beam-assist-s2`, 고른 에피소드 5 | 3.21초 | 화면 전체 |
| `run_beam_assist_rule.mp4` | 위와 같음 | 3.21초 | 재생 화면만 |
| `run_laser_first_sac.mp4` | `2026-11-15_220345_sac-fs1-s0-v3`, 1,000,000 step, 에피소드 5 | 10초 | 확대 화면을 40배로 바꿔 찍음(viewer 의 값은 80배) |
| `run_beam_assist_neural.mp4` | `2026-11-17_201645_neural-nostim-sac-beam-assist-s1`, 1,000,000 step, 에피소드 3 | 10초 | |

- `fly_closeup.png` 는 고른 에피소드 5 의 3.12초 시점이고, 확대 화면의 시야각을 0.17° 로 좁히고 검은 배경과 흰 배경으로 한 번씩 찍어, 두 사진의 차이로 배경을 지웠다.

## Notes

- 2장 상태 벡터의 색은 관측을 만드는 state variable 에 칠했다. 포획기는 **p_f**, ψ, θ, ω_ψ, ω_θ, τ_s 이고 초파리는 ρ_{t-1} 이다. 초파리의 빔 접촉 관측은 따로 둔 state variable 이 없어 칠하지 않았다. 원고 주인의 확인이 필요하다.
- 2장 설계도의 초파리 점은 예시로 둔 한 자리다. 실제 시작 위치는 seed 마다 다르다.