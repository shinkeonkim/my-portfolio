# Clotho 포트폴리오 미디어 (0.5.0)

공개 npm 패키지 `@kokoa/clotho@0.5.0`으로 제작한 1280×720 영상 23개와 포스터를 `public/images/projects/clotho/`에 저장합니다. 기존 4개도 0.5.0으로 다시 렌더링했습니다.

## 제작 방식과 범위

- **엔진 프레임 렌더링 15개**: camera, spotlight, groups, trail, elements, transitions, easing, interpolation, effects, connectors, iteration, chapters, charts, styles, math-baked.
- **실제 브라우저 녹화 8개**: presenter, scroll, element, deeplink, checkpoint, responsive, mdx, tooling.
- tooling은 실제 `clotho diff`, `clotho explain`, `clotho storyboard`를 먼저 실행한 뒤 그 결과를 브라우저에서 탐색하는 녹화입니다. 터미널 실시간 녹화는 아닙니다.
- charts의 수치는 기능 설명용 예시 데이터이며 성능 측정 결과가 아닙니다.
- math-baked는 MathJax 3.2.2의 실제 글리프를 `bakeMathElements`로 문서에 저장합니다. 재생 시 조판기를 호출하지 않습니다.
- 프레임 렌더링은 30fps, 브라우저 녹화는 Playwright 기본 캡처 주기를 사용합니다. 모든 영상은 H.264/yuv420p, 무음, faststart입니다.

## 출처

- SNS 자료: `sns-posts/2026-09-clotho` 및 `sns-posts/scripts/compose.ts`의 예제·설명을 바탕으로 가로형 구성을 새로 작성했습니다.
- JSON 복사본: `clotho-docs/public/animations/documents/` → `documents/`.
- charts와 styles는 공식 문서의 스키마를 바탕으로 이 폴더에서 만든 시연 문서입니다.
- 기능 확인: [0.5.0 변경 기록](https://github.com/shinkeonkim/clotho/blob/main/CHANGELOG.md), [차트](https://clotho-docs.shinkeonkim.com/docs/chart), [스타일](https://clotho-docs.shinkeonkim.com/docs/style), [삽입·발표·스크롤](https://clotho-docs.shinkeonkim.com/docs/embedding), [CLI](https://clotho-docs.shinkeonkim.com/docs/tooling).
- 모든 릴리스 항목을 각각 녹화한 목록은 아닙니다. `dev` 라이브 리로드, `code.source` 동기화 등은 이번 영상 범위에 포함하지 않습니다.

## 재생성

이 폴더에서 실행합니다. Bun, Node, ffmpeg, Chromium(Playwright), `~/Library/Fonts/Pretendard-Regular.otf`와 `Pretendard-Bold.otf`가 필요합니다.

```sh
bun install --frozen-lockfile
bunx playwright install chromium
bun bake-math.mjs
bun render.mjs
bun build-studio.mjs
```

`build-studio.mjs`는 패키지를 브라우저용으로 번들링하고 실제 CLI 실행 결과와 MDX 정적 HTML을 `../../.private/clotho-studio/`에 만듭니다. 이후 터미널 두 개에서 실행합니다.

```sh
python3 -m http.server 5181 --bind 127.0.0.1 --directory ../../.private/clotho-studio
```

```sh
node record.mjs
```

개별 재생성: `CLIP=charts bun render.mjs`, `node record.mjs checkpoint responsive`. 브라우저 원본 WebM과 검증 기록은 `.private/clotho-recordings/`에 남으며 공개 사이트에는 MP4·PNG만 포함합니다.

## 확인

영상마다 포스터와 설명을 제공하고 사용자가 재생하기 전에는 MP4를 불러오지 않습니다. `ffprobe`로 해상도·코덱·길이를 검사하고 브라우저에서 모든 영상의 실제 디코딩, 모바일 배치와 이미지 확대를 확인합니다. 딥링크와 반응형 녹화 스크립트는 복원된 재생 시각·속도를 검사합니다.
