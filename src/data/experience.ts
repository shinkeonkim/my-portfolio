import type { Experience } from '@/types'

const EXP_IMG = '/images/experience'

export const experiences: readonly Experience[] = [
  {
    company: 'acrossB',
    totalPeriod: '2026.09 ~ 현재',
    roles: [
      {
        team: 'acrossB',
        position: 'Full Stack Developer',
        period: { start: '2026-09', end: null },
        stack: [
          'Nest.js',
          'TypeORM',
          'React.js',
          'TypeScript',
          'AWS SQS',
          'AWS EventBridge',
          'Datadog',
        ],
        details: [
          {
            title: '베트남 3PL 벤더 WMS 연동 신규 구축 + 출고 런칭',
            period: '2026.10 ~ 2026.12',
            impact: '인수 7주 만에 연동 완료 · 출고 지시 묶음 처리 30~34초 → 10~16초 · 런칭 후 결품·지연 0건',
            bullets: [
              '<strong>연동 구축</strong>: 재고, 입고, B2C 출고, B2B 출고, 배송 추적을 사내 주문·창고 시스템과 연결했습니다. 기존 서비스를 거의 고치지 않는 커넥터 구조로 만들어 다음 WMS 연동 비용을 줄였습니다.',
              '<strong>병렬 출고 지시</strong>: 순차 호출을 병렬 호출로 바꿔 15건 묶음의 처리 시간을 30~34초에서 10~16초로 줄였습니다.',
              '<strong>결품 선차단</strong>: 창고 재고 할당을 확인한 뒤에만 송장을 붙이도록 출고 흐름을 재설계해, 결품 주문의 송장이 마켓플레이스 패널티로 이어지는 위험을 출고 시작 전에 없앴습니다.',
              '<strong>동시성 제어</strong>: 같은 B2B 출고 요청이 동시에 들어와도 한 건만 생성되도록 막아 재고 이중 점유를 차단했습니다.',
              '<strong>관측성</strong>: 벤더 API 호출 결과를 로그, 대시보드, 경보로 연결해 출고 뒤 생긴 운영 문제(상품 등록 실패, 주소 거절)를 모두 당일 발견하고 당일 수정했습니다.',
              '<strong>주소 체계 전환</strong>: 벤더가 동(Ward) 정보가 없는 주소를 거절하는 것을 찾아 주소 입력을 성·군·동 3단계로 바꿨고, 거절되던 첫 주문들이 수정 뒤 모두 생성됐습니다.',
              '<strong>대량 점검과 자동 복구</strong>: 출고 전 B2C 주문 1,002건을 한 번에 넣어 14분 만에 오류 없이 벤더 창고까지 등록했습니다. 결품으로 회수된 주문은 재고가 돌아오면 자동으로 다시 승인되게 해, 주문이 빠르게 늘어난 런칭 2주 동안 결품이나 지연 없이 처리했습니다.',
            ],
          },
          {
            title: '운영 장애 근본 원인 추적 + 구조 개선',
            period: '2026.09 ~ 2026.12',
            impact: '화면 크래시 30일 2,000건+ → 0건 · 500 오류 554건 → 0건 · 인증 메일 지연 17~20분 → 0.1초',
            bullets: [
              '<strong>화면 크래시</strong>: 브라우저 자동 번역이 DOM을 바꿔 입고·B2B 화면이 반복해서 죽던 문제를 전 앱에서 막아, 30일 2,000건이 넘던 크래시를 0건으로 만들었습니다.',
              '<strong>대량 데이터</strong>: 대형 고객사 화면의 500 오류(30일 554건)를 없애고 같은 조회를 0.3초에 끝나게 했습니다. 최대 2시간 24분 밀리던 재고·주문 백필 주기는 1~2분으로 줄였습니다.',
              '<strong>알림 큐 분리</strong>: 대량 알림에 밀려 인증 코드가 만료되던 인증 메일을 전용 큐로 분리해 17~20분 지연을 0.1초 이내로 줄였습니다.',
              '<strong>배포 중 메시지 유실</strong>: 애플리케이션이 다 뜨기 전에 SQS 메시지를 받아 잃어버리던 원인을 찾아 고치고, 같은 구조를 가진 4개 서비스에 같은 수정을 함께 넣어 배포 때마다 재고·출고 메시지를 잃을 수 있던 위험을 없앴습니다.',
              '<strong>정리</strong>: 흩어져 있던 백오피스 WMS 메뉴를 한곳에 모으고 커넥터의 미사용 코드를 지웠습니다.',
            ],
          },
          {
            title: '주문 접수 단계 주소 검증',
            period: '2026.09 ~ 2026.10',
            impact: '송장 발급 실패의 94%를 차지하던 주소 오류를 접수 단계로 앞당겨 차단 · 차단 건의 89%가 약 2분 내 수정',
            bullets: [
              '송장 발급 실패의 94%가 주소 문제였고, 운영자가 실패 뒤에 손으로 고치고 있었습니다.',
              '엑셀 주문 업로드와 주소 수정 시점에 우편번호와 주(State)를 대조해 오류 주문의 출고를 막았습니다.',
              '주문 업로드 양식에 국가별 주 선택 목록과 국가코드 자동입력을 넣어 잘못된 값이 들어오는 경로를 줄였습니다.',
            ],
          },
          {
            title: '창고 상품 자동 연동 복구 + 적용 범위 확장',
            period: '2026.12',
            impact: '출시 뒤 동작하지 않던 자동 연동을 복구 · 고객사가 새 창고를 연동해도 상품을 따로 등록하지 않게 함',
            bullets: [
              '출시 뒤 한 번도 동작하지 않던 상품 자동 연결의 원인이 빠진 이벤트 규칙임을 찾아 넣고, 비어 있던 연결은 백필로 채웠습니다.',
              '자동 연동을 쓰지 않던 해외 창고까지 대상을 넓혔고, 기존 상품 4,000여 개는 배포 전에 대조해 바뀌는 값이 없음을 확인했습니다.',
            ],
          },
          {
            title: '운영자·CS 화면과 알림 개선',
            period: '2026.10 ~ 2026.12',
            impact: '"0건"으로 보이던 알림 사각지대 제거 · CS가 다른 도구 없이 주문 화면에서 바로 확인·조치',
            bullets: [
              '<strong>배송 이상 알림</strong>: 조회 실패를 "0건" 대신 "확인 실패"로 알리고 1만 건 상한을 없앴습니다. Slack 알림은 고객사별로 묶어 담당자를 멘션하게 했습니다.',
              '<strong>배송주문 화면</strong>: 포장 영상을 주문 화면에서 바로 열 수 있게 해 CS가 파손·누락 문의에 바로 답하게 했습니다.',
              '<strong>지연 규칙</strong>: 주문은 바로 만들되 정한 시간 동안 작업 시작만 막는 규칙 액션을 추가해, 대기 주문이 화면에서 사라지던 문제를 없앴습니다.',
              '<strong>상품·재고 이슈</strong>: 이슈를 문제 SKU별로 나눠 보여 줘 운영자가 고칠 상품을 바로 찾게 했습니다.',
            ],
          },
          {
            title: '운영 지원: 외부 WMS 사용량 가시화 + WMS 문의 봇 개선',
            period: '2026.10 ~ 2026.12',
            impact: '담당 밖 비용 문제를 먼저 숫자로 드러냄 · 제안한 리뷰 단계 점검이 사용량 증가 PR을 오탐 없이 모두 검출',
            bullets: [
              '외부 WMS의 데이터 사용량 대시보드 초기 버전을 만들어 누적·일평균 사용량과 목표치를 한 화면에서 보게 했습니다.',
              '사용량을 늘리는 변경을 머지 뒤가 아니라 코드 리뷰 단계에서 잡는 점검을 제안했고, 시험 적용에서 대상 PR 3건을 오탐 없이 모두 잡았습니다(기존 점검은 1건).',
              'WMS 문의 Slack 봇이 한 질문에 13번 하던 목록 조회를 한 번으로 줄여 운영팀이 더 빠르고 정확한 답을 받게 했습니다.',
            ],
          },
        ],
      },
    ],
  },
  {
    company: '(주) 그렙: 프로그래머스',
    totalPeriod: '2019.06 ~ 2025.03 (총 경력 3년 2개월)',
    developerPeriod: '개발 경력 2년 8개월',
    roles: [
      {
        team: '교육솔루션팀',
        position: 'SW Engineer',
        period: { start: '2024-07', end: '2025-03' },
        stack: [
          'Ruby on Rails',
          'ActiveAdmin',
          'Sidekiq',
          'PostgreSQL',
          'RSpec',
          'Python',
          'GitHub Actions',
          'Django',
        ],
        details: [
          {
            title: 'KDT 수강생 역량진단리포트 백엔드 단독 개발',
            period: '2024.07 ~ 2025.02',
            impact: '백엔드 단독 개발 6개월 · PM, 기획, 디자인, QA와 협업해 점진 출시',
            bullets: [
              '채점부터 점수 정규화, 평가 기준 매칭, 리포트 생성, 알림과 열람 추적까지 전체 파이프라인을 설계했습니다.',
              '운영 요구가 달라진 1차 모델을 폐기하고 2차 모델로 재설계했습니다. 코스별 활성화와 5차 점진 릴리즈로 이관 위험을 낮췄습니다.',
              '백분위 계산을 PostgreSQL 윈도우 함수로 위임하고, 배치 잡은 EXPLAIN으로 seq scan에서 bitmap index scan으로 전환했습니다.',
              '삭제 방어선은 모델에 두고, N+1과 플래키 테스트는 발생 경로와 근본 원인까지 추적해 회귀를 막았습니다.',
            ],
            images: [`${EXP_IMG}/notion-01.png`, `${EXP_IMG}/notion-02.png`],
          },
          {
            title: '원티드 KDT 서비스 (wantedlms) 멀티 테넌트 분기 작업',
            period: '2024.07 ~ 2024.11',
            impact: '동일 코드베이스로 두 LMS를 운영해 공통 변경의 원자성과 유지보수성을 확보',
            bullets: [
              '환경별 YAML 설정으로 프로그래머스와 wantedlms의 기능을 활성화하거나 비활성화했습니다.',
              '저장소 fork 대신 단일 코드베이스를 유지해 공통 기능을 한 번에 배포하고 이중 유지보수 비용을 피했습니다.',
            ],
          },
          {
            title: '프로그래머스 프로젝트 LMS V1 API 신규 도입 + service object 분리',
            period: '2024.08 ~ 2025.02',
            impact: '레거시 API를 도메인별 V1으로 전환하고 핵심 로직을 분리해 인계 비용을 절감',
            bullets: [
              '레거시 /api/school/*를 /api/v1/lms/*로 전환하고 school 도메인을 lms와 learn으로 분리했습니다.',
              '에러 응답을 code + message 객체로 통일해 프론트엔드의 분기와 파싱 로직을 단순화했습니다.',
              '수료증 발급과 학생 재초대 로직을 service object로 분리하고, 어드민 일괄 재초대 기능을 추가했습니다.',
              '기능 PR마다 apipie 문서를 함께 갱신하고 공통 응답은 Definitions 모듈로 추출했습니다.',
            ],
          },
          {
            title: '프로그래머스 스쿨 / 캠퍼스 LMS 유지보수 및 신규 기능 개발',
            period: '2024.07 ~ 2025.03',
            impact: '운영 이슈를 근본 원인과 회귀 스펙까지 연결해 반복 장애를 예방',
            bullets: [
              'Sentry와 사내 Slack으로 접수된 이슈를 근본 원인까지 추적하고 회귀 스펙과 함께 수정했습니다.',
              '어드민 검색의 컬럼명 불일치는 alias_attribute로 해결해 컬럼 rename과 다운타임 위험을 피했습니다.',
              '자유 텍스트 입력은 자동완성 검색으로 교체해 잘못된 값이 유입되는 경로를 제거했습니다.',
            ],
          },
        ],
      },
      {
        team: '채용서비스팀',
        position: 'SW Engineer',
        period: { start: '2020-12', end: '2022-10' },
        stack: [
          'Ruby on Rails',
          'Vue.js',
          'TypeScript',
          'Composition API',
          'Python',
          'Flask',
          'AWS Lambda',
          'DynamoDB',
          'Terraform',
          'AWS Personalize',
          'ActionCable',
          'PostgreSQL',
          'ElasticSearch',
          'Sidekiq',
          'ActiveAdmin',
          'RSpec',
          'Rugged',
          'Docker',
        ],
        details: [
          {
            title: '이력서 모델 jsonb → 정규화 무중단 마이그레이션 + schema 방법론 확립',
            period: '2022.05 ~ 2022.10 (집중) · 무중단 정리 방법론 일관 적용',
            impact: 'JSONB 병목을 해소하고 무중단 4단계 마이그레이션을 여러 도메인의 표준으로 확산',
            bullets: [
              '경력, 프로젝트, 교육, 수상, 활동, 논문을 담던 6개 JSONB 컬럼은 필터와 집계 요구가 늘며 인덱싱과 쿼리 복잡도의 병목이 됐습니다.',
              'GIN 인덱스 보강과 정규화 테이블 전환을 비교한 뒤, 정렬·조인·통계 확장성을 위해 도메인별 모델로 정규화했습니다.',
              'ignored_columns 반영, 사용처 이관, 컬럼 삭제, 테이블 삭제의 4단계로 신·구 서버가 공존하는 배포 구간의 500 오류를 차단했습니다.',
              '이 절차를 회사, 채용공고, 대회, 프로필 등 다른 도메인의 무중단 스키마 변경 표준으로 확산했습니다.',
            ],
          },
          {
            title: '전사 본인인증 프로젝트 신규 구축 + 프로그래머스 프로젝트 통합',
            period: '2022.07 ~ 2022.09',
            impact: '사내 공용 인증 서비스를 구축해 서비스별 NICE 연동 부담과 운영 요소를 제거',
            bullets: [
              'Flask, Lambda Container Image, API Gateway, DynamoDB, Terraform으로 공용 인증 서비스를 신규 구축했습니다.',
              'alpha, beta, production의 ECR 계정과 Lambda 함수, SSO 프로필, Terragrunt 디렉터리를 분리했습니다.',
              'DynamoDB의 HASH 키와 TTL로 만료 데이터를 자동 제거해 RDBMS와 cron 조합보다 운영 요소를 줄였습니다.',
              '예제 Django 앱과 ActionCable 인증 흐름을 제공해 프로그래머스 프로젝트의 통합 시간을 단축했습니다.',
            ],
          },
          {
            title: '채용 도메인 SSR → SPA 전환 (개발자 검색 + 채용공고) + 서브도메인 분리',
            period: '2021.01 ~ 2022.07',
            impact: 'Rails SSR과 CoffeeScript 강결합 구조를 API + Vue TypeScript SPA로 전환',
            bullets: [
              '<strong>개발자 검색 SPA 전환</strong>: 807개 파일 규모로, Rails SSR과 CoffeeScript에 강결합된 컨트롤러를 백엔드 API와 Vue Composition API·TypeScript 도메인 모델 기반 SPA로 분리했습니다.',
              '<strong>채용공고 SPA 전환</strong>: 6종 필터를 독립 컴포넌트로 나누고 필터 chip, URL 동기화, AutoComplete, 스켈레톤 UI를 정리하면서 모달·라우터·인터셉터 단위의 RSpec과 Jest 테스트를 보강했습니다.',
              '<strong>검색 백엔드 분리</strong>: 텍스트 분석과 랭킹은 ElasticSearch가, 정확 매칭·집합 연산·접근 제어는 PostgreSQL이 담당하게 했습니다. RDB만으로 유사도와 형태소 분석까지 처리하는 대안보다 쿼리 부담과 자체 운영 범위를 줄였습니다.',
              '<strong>쿼리 재사용 구조</strong>: 열람·차단·북마크·제안·인재풀 조건을 조합 가능한 scope 체인과 concern으로 통합했습니다. ransack 화이트리스트와 Arel 바인드 파라미터로 SQL Injection 경로도 함께 차단했습니다.',
              '<strong>서브도메인 분리</strong>: career.programmers.co.kr과 채용 전용 Sidekiq 서버(job_career)를 떼어내고 hera-client SPA 저장소를 통합해 자원 격리와 독립 배포가 가능한 구조를 만들었습니다.',
            ],
            images: [`${EXP_IMG}/notion-06.png`, `${EXP_IMG}/notion-05.png`],
          },
          {
            title: '이력서 GitHub 분석기 정밀도·운영 안정성 개선',
            period: '2021.07 ~ 2021.09 · 2022.03 후속 대응',
            impact: '미분석 커밋 0건 달성 · 알림 노이즈 감소 · PAT 노출 제거',
            bullets: [
              'Rugged::Walker 정렬 옵션과 단일 커밋 저장소의 엣지 케이스를 보완해 미분석 커밋을 0건으로 줄였습니다.',
              'Timeout과 HTTP 오류를 banned와 error 상태로 구분해 정상적인 제한 상황이 운영 알림을 오염시키지 않게 했습니다.',
              'clone URL의 PAT를 제거하고 GitHub의 git:// 중단에 맞춰 https://로 즉시 전환했습니다.',
              '대형 저장소의 Octokit 페이지네이션과 통계 화면을 안정화하고 banned 상태를 UI에 반영했습니다.',
            ],
          },
          {
            title: '추천 채용공고 ES → AWS Personalize 개인화 추천 전환',
            period: '2021.04 PoC · 2021.07 ~ 2021.12 안정화',
            impact: '자체 고정 추천을 관리형 개인화로 전환해 클릭률과 지원율을 개선',
            bullets: [
              '자체 랭킹 구현 대신 AWS Personalize Campaign을 선택해 스코어링과 재훈련 운영을 관리형 서비스에 위임했습니다.',
              'Rails console PoC와 API 클라이언트 싱글톤화로 초기 연동을 검증했습니다.',
              '클릭 이벤트와 랜덤 노출 비율을 함께 추적해 채용공고 클릭률과 지원율 개선을 확인했습니다.',
              '추천 영역을 채용공고에서 과제테스트 연습 페이지까지 확장했습니다.',
            ],
            images: [`${EXP_IMG}/notion-04.png`],
          },
          {
            title: '대회 도메인 확장 + 서비스 품질 개선 (커버리지·에러 알림)',
            period: '2020.12 ~ 2022.10',
            impact: '대회 시스템을 확장하고 테스트 커버리지를 70%에서 80%로 개선',
            bullets: [
              '<strong>도메인 확장</strong>: 회사 어드민, 상세 검색, 등록 데이터 엑셀 다운로드, 통계, 반응형 레이아웃을 점진 출시하고 대회 상세·지원·리더보드·지원 취소 V1 API를 함께 확장했습니다.',
              '<strong>대량 등록 최적화</strong>: find_or_create_by 반복 호출을 activerecord-import 배치 삽입과 on_duplicate_key_ignore로 바꿔, 등록 건수에 비례하던 SELECT·INSERT 왕복을 줄이고 중복 처리를 DB 제약에 맡겼습니다.',
              '<strong>쿼리 설계</strong>: 참여 회사 집합은 Ruby의 map·flatten·uniq 대신 has_many :through와 distinct association으로 계산해 재사용했고, 지원서 만료 시각은 조회 때마다 계산하지 않고 revoke_at 컬럼에 저장해 배치 스캔 조건을 단순화했습니다.',
              '<strong>정확성과 성능의 분리</strong>: 누적되는 종료 대회 목록에는 페이지네이션을 선제 적용하고, 검증 로직은 오차가 생길 수 있는 counter_cache 대신 실시간 count를 써서 정확성이 필요한 경로와 근사값이 허용되는 경로를 구분했습니다.',
              '<strong>테스트 커버리지 70% → 80%</strong>: 컨트롤러·모델·정책·팩토리 스펙을 보강하고, 팩토리는 let_it_be로 전환하며 build 객체에는 refind: false를 적용했습니다.',
              '<strong>플래키 테스트 근절</strong>: 재실행으로 넘기지 않고 정렬 비결정성, 부동소수점 정밀도, 외부 연동 스텁을 근본 원인까지 추적했습니다. 외부 API 스텁은 WebMock과 Sinatra 기반 Fake 앱으로 실제 라우팅 구조를 재현했습니다.',
            ],
            images: [`${EXP_IMG}/notion-03.png`],
          },
        ],
      },
      {
        team: '알고리즘 컨텐츠팀',
        position: '알고리즘 컨텐츠 제작자',
        period: { start: '2019-06', end: '2020-08' },
        stack: ['C/C++', 'Python', 'Java'],
        details: [
          {
            title: '프로그래머스 알고리즘 문제 출제 / 검수 / 워크플로 자동화',
            period: '2019.06 ~ 2019.08 · 2019.12 ~ 2020.02 · 2020.06 ~ 2020.08 (인턴 3차)',
            impact: '세 차례의 인턴십 동안 출제에서 검수와 자동화 도구 개발까지 책임 범위를 확대',
            bullets: [
              '여러 난이도와 유형의 알고리즘 문제를 출제하고 정확성, 품질, 타 서비스와의 중복 여부를 검수했습니다.',
              '출제, 검수, 피드백, 수정, 최종 검수로 이어지는 협업 워크플로를 정착시켰습니다.',
              '랜덤 단어 기반 아이디어 발굴, 문제 템플릿, 테스트 케이스 생성 도구로 반복 작업을 자동화했습니다.',
            ],
          },
        ],
      },
    ],
  },
  {
    company: '대한민국 육군 특전사령부: 제11공수특전여단',
    totalPeriod: '2022.11 ~ 2024.05',
    roles: [
      {
        team: '정보체계운용정비병',
        position: '175.103',
        period: { start: '2022-11', end: '2024-05' },
        stack: [],
        details: [
          {
            title: '정보체계 운영 · 유지보수',
            period: '2022.11 ~ 2024.05',
            impact: '부대 인트라넷과 서버, 전산 장비, 웹 페이지의 안정적인 운영 지원',
            bullets: [
              'NAC와 방화벽을 포함한 인트라넷, 서버, 전산 장비를 운영하고 유지보수했습니다.',
              '부대 웹 페이지와 내부망을 관리해 일상적인 정보체계 운영을 지원했습니다.',
            ],
          },
        ],
      },
    ],
  },
] as const
