import type { Project } from '@/types'

export const clotho: Project = {
  slug: 'clotho',
  name: 'Clotho',
  subtitle: 'JSON 시각화 애니메이션 엔진 · 편집기 · 문서',
  period: {
    start: '2026.08',
    end: null,
  },
  scale: 'major',
  status: 'in-progress',
  roles: ['라이브러리 개발', '시각 편집기 개발', '문서·배포'],
  team: {
    size: 1,
    lead: true,
  },
  stack: ['TypeScript', 'React', 'Vue', 'SVG', 'Astro', 'Cloudflare Workers'],
  oneLiner: 'JSON 문서 하나로 애니메이션의 재생·편집·내보내기를 연결합니다.',
  description:
    '<p>블로그에서 알고리즘·네트워크 개념을 설명하기 위해 만든 애니메이션 시스템을, 블로그 밖에서도 사용할 수 있도록 <strong>Clotho</strong>라는 오픈소스 패키지로 분리했습니다. 380개 넘게 쌓인 기존 문서를 출발점으로 엔진·시각 편집기·사용자 문서를 함께 발전시키고 있습니다.</p>' +
    '<p>핵심은 <strong>화면 = f(문서, 시각 t)</strong>입니다. 이전 프레임의 상태를 누적하지 않고 현재 화면을 계산하므로 재생, 되감기, 정지 이미지, GIF 출력과 에디터 미리보기가 같은 렌더링 규칙을 공유합니다.</p>' +
    '<p>아래 영상은 공개된 <code>@kokoa/clotho 0.5.0</code>으로 제작했습니다. 차트·스타일과 기존 시각화 기능은 실제 JSON에서 프레임을 렌더링했고, 스크롤·발표·딥링크·반응형·체크포인트는 브라우저 조작을 녹화했습니다. CLI 영상에는 실제 diff·explain·storyboard 명령의 실행 결과를 담았습니다.</p>',
  hero: '/images/projects/clotho/cover.png',
  media: [
    {
      type: 'video',
      url: '/images/projects/clotho/math-baked.mp4',
      poster: '/images/projects/clotho/math-baked.png',
      category: '0.5.0 · 차트·수식·렌더 스타일',
      caption:
        'Math · 0.4.2 수식 요소에 0.5.0 사전 변환을 적용해 실제 MathJax 글리프를 재생합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/charts.mp4',
      poster: '/images/projects/clotho/charts.png',
      category: '0.5.0 · 차트·수식·렌더 스타일',
      caption: 'Charts / bar + line · 데이터를 평범한 요소로 컴파일합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/styles.mp4',
      poster: '/images/projects/clotho/styles.png',
      category: '0.5.0 · 차트·수식·렌더 스타일',
      caption: 'Render styles · 한 문서를 clean · sketch · mono로 재사용합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/presenter.mp4',
      poster: '/images/projects/clotho/presenter.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption: '발표자 모드 · 키보드로 구간을 재생하고 발표자 노트와 블랙아웃을 전환합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/scroll.mp4',
      poster: '/images/projects/clotho/scroll.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption: '스크롤리텔링 · 실제 스크롤로 재생 시각을 바꾸고 위로 스크롤해 되감습니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/element.mp4',
      poster: '/images/projects/clotho/element.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption: 'Web Component · clotho-player의 재생·테마·속도를 실제로 조작합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/deeplink.mp4',
      poster: '/images/projects/clotho/deeplink.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption: '챕터 딥링크 · 챕터와 속도를 URL에 담고 새로 열어 동일한 상태를 복원합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/mdx.mp4',
      poster: '/images/projects/clotho/mdx.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption: 'Markdown / MDX · 빌드 시 생성된 정적 SVG 포스터를 DOM 플레이어로 전환합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/tooling.mp4',
      poster: '/images/projects/clotho/tooling.png',
      category: '0.5.0 · 실제 브라우저 녹화',
      caption:
        'diff · explain · storyboard · 실제 CLI 실행 결과에서 문서 변경·가시성·챕터별 정지 이미지를 확인합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/checkpoint.mp4',
      poster: '/images/projects/clotho/checkpoint.png',
      category: '기존 기능 · 상호작용과 반응형',
      caption: 'Interactive checkpoint · 정해진 시점에 멈춰 독자의 선택을 받고 재생을 이어갑니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/responsive.mp4',
      poster: '/images/projects/clotho/responsive.png',
      category: '기존 기능 · 상호작용과 반응형',
      caption: 'Responsive stage · 컨테이너 폭에 맞춰 배치를 바꾸면서 현재 재생 시각을 유지합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/elements.mp4',
      poster: '/images/projects/clotho/elements.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Elements · 도형·텍스트·이미지·코드를 한 문서에 배치합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/transitions.mp4',
      poster: '/images/projects/clotho/transitions.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Entry & exit · 등장과 퇴장도 설명의 흐름에 맞춰 설계합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/easing.mp4',
      poster: '/images/projects/clotho/easing.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Easing · 같은 이동 거리도 속도 곡선에 따라 다르게 느껴집니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/interpolation.mp4',
      poster: '/images/projects/clotho/interpolation.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Interpolation · 위치뿐 아니라 색과 경로도 키프레임으로 연결합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/effects.mp4',
      poster: '/images/projects/clotho/effects.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Highlight / pulse / flow · 중요한 대상과 정보가 흐르는 방향을 드러냅니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/connectors.mp4',
      poster: '/images/projects/clotho/connectors.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Connectors & anchors · 요소가 움직여도 연결선은 경계를 따라갑니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/iteration.mp4',
      poster: '/images/projects/clotho/iteration.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Repeat & stagger · 반복되는 패턴을 시간차가 있는 애니메이션으로.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/chapters.mp4',
      poster: '/images/projects/clotho/chapters.png',
      category: '기본 표현 · 시간과 관계',
      caption: 'Chapters · 애니메이션을 설명의 단계로 나눕니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/camera.mp4',
      poster: '/images/projects/clotho/camera.png',
      category: '카메라 · 강조와 움직임',
      caption: 'Camera · 요소의 현재 경계를 기준으로 확대하고 이동 대상을 추적합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/spotlight.mp4',
      poster: '/images/projects/clotho/spotlight.png',
      category: '카메라 · 강조와 움직임',
      caption: 'Spotlight · 색의 의미를 보존하면서 주변을 어둡게 합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/groups.mp4',
      poster: '/images/projects/clotho/groups.png',
      category: '카메라 · 강조와 움직임',
      caption: 'Group · 중첩 변환과 그룹 경계를 넘는 연결선을 표현합니다.',
    },
    {
      type: 'video',
      url: '/images/projects/clotho/trail.mp4',
      poster: '/images/projects/clotho/trail.png',
      category: '카메라 · 강조와 움직임',
      caption: 'Motion trail · 시간 창에서 과거 위치를 다시 계산해 경로를 표현합니다.',
    },
    {
      type: 'image',
      url: '/images/projects/clotho/architecture.png',
      category: '구조',
      caption: '공통 런타임과 Scene graph를 중심으로 작성 도구와 렌더링 어댑터를 분리한 구조',
    },
  ],
  features: [
    {
      title: '0.5.0: 차트·스타일·배포 환경으로 확장',
      content: [
        'bar·line 차트를 기본 요소로 컴파일해 기존 효과와 어댑터를 재사용',
        'clean·sketch·mono 스타일을 공통 scene 변환으로 적용',
        'MDX 포스터·Web Component·딥링크·스크롤리텔링·발표자 모드',
        'diff·explain·storyboard CLI로 문서 변경, 가시성 진단과 정지 이미지 출력',
      ],
    },
    {
      title: '문서와 시각으로 화면을 계산하는 애니메이션 엔진',
      content: [
        '프레임워크 비종속 scene graph를 React·Vue·DOM·SVG 어댑터에서 공유',
        '스키마·참조 무결성 검증, legacy 문서 마이그레이션과 SVG·GIF 내보내기 제공',
      ],
    },
    {
      title: 'React 기반 시각 편집기 패키지',
      content: [
        '키프레임·이펙트·챕터 편집, JSON 가져오기·내보내기 및 실제 플레이어 미리보기',
        '저장소·이미지 업로드를 호스트 앱에서 주입해 독립형 앱과 기존 관리 화면에 통합',
      ],
    },
    {
      title: '문서·AI 저작·재현 가능한 미디어 제작',
      content: [
        '공개 npm 패키지를 사용하는 예제와 문서 사이트를 Cloudflare Workers Static Assets로 배포',
        'AI Skill로 스키마에 맞는 JSON 초안을 만들고 시각 편집기에서 다듬는 저작 흐름',
        '문서와 시각을 입력으로 정지 이미지·영상 프레임을 생성하는 제작 파이프라인',
      ],
    },
  ],
  challenges: [
    {
      title: '여러 렌더링 환경에서 같은 재생 결과 유지',
      problem:
        'React·Vue·DOM·SVG 출력과 에디터 미리보기에서 애니메이션 규칙을 일관되게 적용해야 합니다.',
      approach:
        '문서와 시각만으로 화면을 계산하는 코어와 중립적인 scene graph를 두고, 어댑터는 렌더링 결과를 각 환경에 옮기도록 분리했습니다.',
      result:
        '누적 상태 없이 임의 시점 탐색과 정적 내보내기를 지원하고, 어댑터 동등성 테스트로 출력 일관성을 검증합니다.',
      detail: {
        background:
          '블로그 내부의 애니메이션 기능을 패키지로 추출하면서 기존 문서와 여러 렌더링 환경의 동작을 함께 유지해야 했습니다.',
        decision:
          '상태 계산과 scene graph는 코어에 두고, 어댑터는 결과를 각 환경의 요소로 변환하도록 책임을 나눴습니다.',
        implementation: [
          '문서와 시각에서 현재 상태를 직접 계산',
          'React·Vue·DOM·SVG 어댑터가 공통 scene graph 사용',
          '기존 블로그 문서 회귀 검증, 어댑터 동등성·visual regression·번들 크기 예산 검사',
        ],
        learnings: [
          '재생 로직을 특정 UI 프레임워크에서 분리하면 정적 출력과 저작 도구에도 재사용할 수 있습니다.',
        ],
      },
    },
    {
      title: '색의 의미와 움직임을 보존하는 시각화',
      problem:
        '강조 색이 상태 색을 덮거나, 잔상이 재생 이력에 의존하면 설명하려는 정보가 달라질 수 있습니다.',
      approach:
        'Spotlight는 주변을 어둡게 하고, Motion trail은 현재 시각 이전의 구간을 문서에서 다시 샘플링합니다.',
      result:
        '상태 색을 유지하며 시선을 유도하고, 임의 시점으로 이동해도 같은 이동 경로를 표현합니다.',
      detail: {
        implementation: [
          'Spotlight의 elements·bbox·circle 형태 지원',
          'trail의 시간 창과 샘플 수를 문서에 명시',
          '연속 이동은 선, 단계 이동은 점으로 표현하고 중복 위치는 병합',
        ],
        learnings: [
          '강조와 움직임도 장식이 아니라 원래 데이터의 의미를 보존해야 하는 렌더링 규칙입니다.',
        ],
      },
    },
    {
      title: '독립형 편집기와 기존 앱에 함께 통합',
      problem:
        '편집기 안에 특정 서버의 API나 저장 방식을 고정하면 다른 서비스에서 재사용하기 어렵습니다.',
      approach: 'AnimationRepository와 이미지 업로드 훅을 호스트에서 주입하도록 만들었습니다.',
      result:
        '로컬 저장 기반 독립형 앱과 기존 관리 화면에서 같은 편집기 패키지를 사용할 수 있습니다.',
      detail: {
        implementation: [
          '목록·조회·생성·저장·삭제를 repository 인터페이스로 분리',
          '이미지 처리와 예제 목록을 호스트가 제공',
          '실제 Clotho 플레이어로 독립 미리보기',
        ],
        learnings: [
          '편집기의 기본 기능과 서비스별 데이터 계층 사이의 경계를 명확히 하는 것이 패키지 재사용의 핵심입니다.',
        ],
      },
    },
  ],
  contributions: [
    {
      title: '엔진·편집기·문서 패키지 구성',
      summary: '재생 규칙은 공통 코어에 두고, 렌더링 어댑터와 호스트별 저장 동작을 분리합니다.',
      items: [
        '문서 검증과 마이그레이션 CLI, SVG·GIF 내보내기',
        '호스트 주입형 편집기 저장소와 이미지 처리',
        '공개 npm 패키지 기반 문서 실행 예제',
      ],
    },
  ],
  links: [
    {
      label: 'clotho',
      url: 'https://github.com/shinkeonkim/clotho',
      type: 'github',
    },
    {
      label: 'clotho-docs',
      url: 'https://github.com/shinkeonkim/clotho-docs',
      type: 'github',
    },
    {
      label: 'clotho-editor',
      url: 'https://github.com/shinkeonkim/clotho-editor',
      type: 'github',
    },
    {
      label: '사용자 문서',
      url: 'https://clotho-docs.shinkeonkim.com/',
      type: 'other',
    },
    {
      label: '에디터 실행',
      url: 'https://clotho-editor.shinkeonkim.com/',
      type: 'demo',
    },
  ],
}
