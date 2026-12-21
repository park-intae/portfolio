import type { ProjectsData } from '../../types/portfolio';

export const projectsContent: ProjectsData = {
  projects: [
    {
      id: 'project-boim',
      title: 'Boim',
      subtitle: '개인 보험 캘린더 & AI 보장 진단 플랫폼',
      description: '흩어진 내 보험을 3열 SPA 캘린더 대시보드로 한눈에 관리하고, Gemini AI 보장 진단과 모바일 인앱 OCR 스캔 등록을 제공하는 크로스 플랫폼 서비스입니다.',
      detailedDescription: '흩어진 내 보험을 3열 SPA 캘린더 대시보드로 한눈에 관리하고, Gemini AI 보장 진단과 모바일 인앱 OCR 스캔 등록을 제공하는 크로스 플랫폼 서비스입니다.',
      tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'Expo (React Native)', 'NestJS', 'PostgreSQL', 'Prisma', 'Gemini API', 'Turborepo', 'Vitest'],
      imageUrl: './images/Boim.png',
      demoUrl: 'https://park-intae.github.io/Boim/',
      githubUrl: 'https://github.com/park-intae/Boim',
      notionUrl: 'https://app.notion.com/p/shmellang/SPA-3d3b99225a2b8025abd0e8448ed82d85',
      period: '2026.02 - 2026.04',
      teamType: 'solo',
      contribution: '흩어진 내 보험을 3열 SPA 캘린더 대시보드로 한눈에 관리하고, Gemini AI 보장 진단과 모바일 인앱 OCR 스캔 등록을 제공하는 크로스 플랫폼 서비스입니다.',
      highlights: [
        'Vite 청크 분할과 지연 로딩·비동기 CSS 로딩으로 초기 로드 JS 54.7% 분리(메인 엔트리 947.85kB → 102.94kB, Fast 3G 전송 51.9% 단축) 및 Lighthouse 성능 96점 / 접근성·SEO 100점 달성',
        '무효화 연동 30분 TTL 캐시와 동시 요청 병합 및 3단계 AI 폴백(최신 Gemini → 하위 모델 → 자체 규칙 엔진)으로 중복 실행 66.7% 방지 및 외부 API 호출 28.6% 절감',
        '좌측 네비게이션 · 중앙 월간 캘린더 및 차트 · 우측 슬라이딩 패널로 페이지 이동 없이 단일 화면에서 처리하는 반응형 3열 SPA 레이아웃 설계',
        '로그인 유지 체크 여부에 따라 localStorage와 sessionStorage를 분기 저장하고, 소셜 로그인 일회용 코드 교환·State 위변조 검증으로 인증 보안과 편의성 양립',
        'Expo 문서 흔들림 감지 자동 촬영과 서버 OCR 정규식·날짜 범위 보정 및 워커 해제를 연결해 1회 스캔으로 7개 항목 자동 입력 구현',
        '도메인 계산 규칙 순수 모듈 분리(윤년·말일 회귀 테스트 및 531개 단위·통합 테스트 CI 연동)와 KST 자정 500건 청크 페이징 알림 배치 구축'
      ],
      metrics: [
        { label: '초기 JS 번들 분리', value: '54.7% 분리 (Fast 3G -51.9%)' },
        { label: 'Lighthouse 성능 / SEO', value: '96점 / 100점 만점' },
        { label: 'AI 중복 호출 방지', value: '66.7% 방지 (API -28.6%)' },
        { label: '테스트 통과', value: '531개 (100% 통과)' }
      ],
      troubleshooting: {
        problem: '초기 메인 번들에 차트와 검증 모듈, 서브 패널이 한꺼번에 묶여 있어 초기 진입이 느리고, CSS 렌더링이 456ms 차단됨',
        cause: 'Recharts(320kB)와 Zod(97kB), 우측 패널 컴포넌트를 엔트리 파일에서 바로 불러오면서 첫 화면에 당장 필요 없는 코드까지 함께 다운로드함',
        solution: 'manualChunks 벤더 분할과 React.lazy 지연 로딩, 비동기 CSS 및 인라인 SVG 목업을 적용해 초기 JS 559.54kB를 분리하고 Lighthouse 성능 96점 달성'
      },
      optimizationImpact: {
        before: '단일 메인 번들 947.85kB (456ms 차단)',
        after: '청크 분할 · 지연 로딩 · 비동기 CSS (초기 JS 464.08kB)',
        impact: '초기 JS 54.7% 분리 · Fast 3G 51.9% 단축'
      }
    },
    {
      id: 'project-1',
      title: 'YOGI',
      subtitle: 'AI 기반 맞춤형 알뜰폰 요금제 진단 및 추천 서비스',
      description: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      detailedDescription: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      tags: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma', 'Turborepo', 'Gemini API', 'Vitest', 'Playwright', 'k6'],
      imageUrl: './images/YOGI_1.webp',
      demoUrl: 'https://project-yogi-frontend.vercel.app/',
      githubUrl: 'https://github.com/park-intae/Project-YOGI',
      notionUrl: 'https://app.notion.com/p/shmellang/YOGI-39eb99225a2b8003a959c4ee8dea3804',
      period: '2026.01 - 2026.03',
      teamType: 'solo',
      contribution: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      highlights: [
        '투트랙 전략으로 정량 선별과 LLM 추천 사유를 비동기 분리해 초기 응답 100ms대를 달성하고, Top 3 핵심 필드만 전달·차순위 정량 분리로 호출당 토큰 64.8%(세션 80.1%) 절감',
        '20개 시나리오 정량 Eval과 센티넬 전처리·JSON 스키마 고정·경량 모델 폴백으로 환각률 23.53% → 0.00% 및 평균 응답 지연 77.2% 개선(5.06s → 1.15s)',
        'k6 50 VUs 부하 테스트 기반 단일 중첩 쿼리 통합·인덱스 추가·Redis 캐싱으로 조회 p95 64~68% 단축(전체 평균 응답 -42.0%, 에러율 0.00%)',
        '우체국 공공데이터 API의 신청 URL 누락을 일배치 웹 크롤링으로 수집·매칭해 추천에서 가입 신청까지 동선 연결',
        'Turborepo 공용 타입 패키지로 빌드 타임 스펙을 검증하고, UUID v4 검증과 외부 격리 CI·Docker 환경으로 배포 결함 방지',
        'API 모킹 Playwright E2E(핵심·폴백 플로우)·@axe-core/playwright 접근성(위반 0건)·Docker Linux 시각 회귀 자동화를 CI(5.6초) 및 AGENTS.md QA 하네스에 연결'
      ],
      metrics: [
        { label: '정량 추천 응답', value: '100ms 이내' },
        { label: 'AI Eval (환각률 / 지연)', value: '0.00% / -77.2%' },
        { label: 'k6 50 VUs 조회 p95', value: '64~68% 단축 (에러 0%)' },
        { label: '종합 테스트 커버리지', value: '92.1% (89개 전수 통과)' }
      ],
      troubleshooting: {
        problem: '추천 사유 생성 시 평균 5.06초 지연과 환각률 23.53%가 발생하고, 50 VUs 동시 부하 시 순차 DB 왕복으로 조회 응답이 저하됨',
        cause: '정량 선별과 무거운 LLM 응답을 단일 동기 요청으로 묶었고, DB 무제한 센티넬 값 노출·순차 4회 쿼리·인덱스 누락이 겹침',
        solution: '정량/AI 비동기 분리, 센티넬 전처리 및 경량 모델 폴백(10초 타임아웃·지수 백오프), 단일 중첩 쿼리 통합 및 Redis 캐싱을 적용'
      },
      optimizationImpact: {
        before: 'LLM 직렬 대기 (5.06s, 환각 23.53%)',
        after: '투트랙 비동기 (<100ms) + Eval·Redis 최적화',
        impact: '초기 응답 100ms대 · 환각 0% · 토큰 -64.8% · p95 -64~68%'
      }
    },
    {
      id: 'project-2',
      title: 'DoorFrame',
      subtitle: '맞춤형 정보 대시보드 크롬 확장 프로그램',
      description: '크롬 새 탭에서 날씨, AI 뉴스 요약, 실시간 코인·국내외 주식 시세, 일정을 한 화면에 모아 제공하는 개인화 대시보드 확장 프로그램입니다.',
      detailedDescription: '크롬 새 탭에서 날씨, AI 뉴스 요약, 실시간 코인·국내외 주식 시세, 일정을 한 화면에 모아 제공하는 개인화 대시보드 확장 프로그램입니다.',
      tags: ['TypeScript', 'React', 'Vite', 'Redux Toolkit', 'Supabase', 'Tailwind CSS v4', 'Framer Motion', 'Gemini API', 'Vitest'],
      imageUrl: './images/DoorFrame.webp',
      demoUrl: 'https://park-intae.github.io/doorframe/',
      githubUrl: 'https://github.com/park-intae/doorframe',
      notionUrl: 'https://app.notion.com/p/shmellang/DoorFrame-2e7b99225a2b80caaf88fec229c4a032',
      period: '2025.10 - 2025.12',
      teamType: 'solo',
      contribution: '크롬 새 탭에서 날씨, AI 뉴스 요약, 실시간 코인·국내외 주식 시세, 일정을 한 화면에 모아 제공하는 개인화 대시보드 확장 프로그램입니다.',
      highlights: [
        '확장 프로그램 환경에 맞춰 Vite CSR로 전환하고 청크 분할·로컬 웹폰트를 적용해 Lighthouse 98점(FCP 0.8s, LCP 1.0s) 달성',
        '새 탭 진입 시 로컬 캐시를 Redux 초기 상태에 동기 주입하고 30분 SWR 패턴을 적용해 2~3초 스켈레톤 대기 해소 및 즉각 렌더링 구현',
        'Supabase Edge Functions 보안 프록시·인메모리 캐싱, 2.5초 타임아웃 대체 기상·클라이언트 역지오코딩 보완, AI 3단계 폴백 및 API 키 만료 Discord 알림으로 외부 장애 대응',
        '단일 공유 웹소켓 300ms 배치 갱신과 비활성 탭 폴링 중단으로 실시간 시세 렌더링 깜빡임 및 백그라운드 호출 부하 절감',
        '데스크탑 해상도별 2열 레이아웃 분기와 내부 스크롤 휠 이벤트 버블링 차단으로 영역별 독립 스크롤 조작감 확보',
        '비대화형 OIDC(chrome.identity)와 단일 탭 OAuth Lock, 익명 세션 분리 및 게스트 데이터 자동 이전으로 인증 충돌과 유실 방지'
      ],
      metrics: [
        { label: 'Lighthouse 성능', value: '67점 → 98점' },
        { label: 'FCP / LCP', value: '0.8초 / 1.0초' },
        { label: '테스트 통과', value: '128개 (커버리지 81.55%)' }
      ],
      troubleshooting: {
        problem: 'Next.js SSR 구조에서 Chrome Storage 하이드레이션 오류가 발생하고 무거운 번들·외부 웹폰트 대기로 Lighthouse 성능 67점에 머무름',
        cause: '확장 스토리지 접근과 맞지 않는 SSR 구조, 무거운 초기 번들과 외부 웹폰트 로드가 초기 렌더링을 지연시킴',
        solution: '확장 환경에 맞는 Vite CSR 구조로 전환하고, 청크 분할과 로컬 웹폰트를 적용해 성능 98점 및 FCP 0.8s 달성'
      },
      optimizationImpact: {
        before: 'Next.js SSR (67점)',
        after: 'Vite CSR · 청크 분할 · 로컬 웹폰트 (98점)',
        impact: 'Lighthouse 67점 → 98점 (FCP 0.8s / LCP 1.0s)'
      }
    },
    {
      id: 'project-3',
      title: 'SpellBook',
      subtitle: '개발 지식 아카이빙을 위한 3D 인터랙티브 플랫폼',
      description: '마법서 컨셉의 3D 인터랙션을 적용해 개발자가 자주 사용하는 커스텀 훅과 코드 스니펫을 아카이빙하고 탐색·다운로드하는 웹 플랫폼입니다.',
      detailedDescription: '마법서 컨셉의 3D 인터랙션을 적용해 개발자가 자주 사용하는 커스텀 훅과 코드 스니펫을 아카이빙하고 탐색·다운로드하는 웹 플랫폼입니다.',
      tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'MySQL', 'Drizzle ORM', 'Docker', 'Vitest'],
      imageUrl: './images/Spellbook.webp',
      githubUrl: 'https://github.com/park-intae/SpellBook',
      notionUrl: 'https://app.notion.com/p/shmellang/SpellBook-332b99225a2b802eb530d34516e76d67',
      period: '2026.03 - 2026.04',
      teamType: 'solo',
      contribution: '마법서 컨셉의 3D 인터랙션을 적용해 개발자가 자주 사용하는 커스텀 훅과 코드 스니펫을 아카이빙하고 탐색·다운로드하는 웹 플랫폼입니다.',
      highlights: [
        '마법서 컨셉의 책장 넘김 애니메이션 및 페이지 전환 UI, 오류 페이지 디자인 구현',
        '코드 문서마다 메타데이터와 sitemap·robots를 설정해 검색에 노출되도록 개선해 Lighthouse SEO 100점 기록',
        '뒤로가기 시 검색 조건이 날아가지 않도록 필터 값을 URL 쿼리로 관리',
        '스니펫을 손쉽게 가져다 쓸 수 있도록 확장자별(.ts, .tsx, .js) 다운로드와 복사 기능 제작'
      ],
      metrics: [
        { label: 'Lighthouse SEO', value: '100점' },
        { label: 'LCP 지표', value: '안정권 달성' }
      ],
      troubleshooting: {
        problem: '책장 넘김 애니메이션 중에 다음 페이지의 텍스트와 UI가 먼저 비쳐 보임',
        cause: '라우트 전환 시 다음 페이지 컴포넌트가 먼저 마운트되어 Framer Motion 애니메이션 종료 전에 내용이 먼저 출력됨',
        solution: '도착 페이지에 가림막 레이어를 덮어두고, 책장이 절반 이상 넘어가는 시점에 맞춰 가림막이 페이드아웃되도록 처리'
      },
      optimizationImpact: {
        before: '전환 시 다음 페이지 먼저 보임',
        after: '가림막 레이어 & 페이드 아웃 타이밍 조절',
        impact: '페이지 전환 중 화면 겹침 문제 해결'
      }
    },
    {
      id: 'project-4',
      title: 'SaveIT',
      subtitle: '지출 관리 캘린더 및 LLM 기반 소비 피드백 서비스',
      description: '사용자의 일별 지출·저축 내역을 캘린더와 통계 차트로 시각화하고, 소비 패턴에 맞춘 LLM 금융 피드백을 제공하는 개인 가계부 웹 서비스입니다.',
      detailedDescription: '사용자의 일별 지출·저축 내역을 캘린더와 통계 차트로 시각화하고, 소비 패턴에 맞춘 LLM 금융 피드백을 제공하는 개인 가계부 웹 서비스입니다.',
      tags: ['React', 'TypeScript', 'Zustand', 'styled-components', 'Java Spring', 'MySQL', 'Google OAuth', 'Gemini API'],
      imageUrl: './images/SaveIT.webp',
      githubUrl: 'https://github.com/park-intae/SaveIT_fullstack',
      notionUrl: 'https://app.notion.com/p/shmellang/SaveIT-2e7b99225a2b80fe95fed2fc93f58b71',
      period: '2024.11 - 2024.12',
      teamType: 'team',
      teamSize: '5인',
      myRole: '팀장 & 프론트엔드 리드',
      contribution: '담당 범위 (5인 팀장 & FE 리드): 프로젝트 기획·WBS 일정 관리, 프론트-백엔드 API 규격 조율, 일별 지출 CRUD 및 캘린더·통계 핵심 UI 구현',
      highlights: [
        "전날 소비를 바로 확인할 수 있도록 7일 고정 달력 대신 일 단위 '롤링 데이트' 구조를 제안해 적용",
        '캘린더 영역을 초과한 카테고리 명이 캘린더 칸을 깨뜨리지 않게 호버 시 슬라이드 애니메이션 동작 UI를 적용해 개선',
        '랜딩 페이지에 금융 명언이 흐르는 가로 스크롤(Marquee) 텍스트 애니메이션 구현',
        'Zustand로 도메인별 상태를 분리해 일별 지출·저축 내역 CRUD와 통계 그래프를 연동'
      ],
      metrics: [
        { label: '프로젝트 기여도', value: '팀장 (리딩 100%)' },
        { label: '사용자 동선 편의성', value: '추가 클릭 없는 롤링 뷰' }
      ],
      troubleshooting: {
        problem: 'HTTPS 배포 환경에서 HTTP 기반 외부 금융 명언 API 연동 시 Mixed Content 차단 및 CORS 에러 발생',
        cause: '외부 API 서버가 HTTPS와 CORS를 지원하지 않는 API 의존성 문제로 인해 브라우저에서 요청을 차단',
        solution: '기존 HTTP 명언 API 대신 Gemini로 금융 명언을 직접 생성하도록 바꿔 Mixed Content·CORS 차단 문제를 해결'
      },
      optimizationImpact: {
        before: '외부 HTTP 명언 API (Mixed Content·CORS 차단)',
        after: 'Gemini 자체 명언 생성으로 전환',
        impact: 'Mixed Content · CORS 차단 해결'
      }
    }
  ],
  otherProjects: [
    {
      id: 'other-1',
      title: 'Bookbook',
      period: '2023.11 - 2023.12',
      teamType: 'team',
      description: '도서 추천 커뮤니티. 팀장으로서 일정 관리와 메인 화면·사이드 네비게이션 UI 구현',
      tags: ['Java Spring', 'JSP', 'JavaScript', 'MySQL'],
      githubUrl: 'https://github.com/park-intae/JAVA_4_origin.git'
    },
    {
      id: 'other-2',
      title: 'Monaming',
      period: '2023.04',
      teamType: 'solo',
      description: 'Monami 공식몰 UI 클론 프로젝트. 기존 float 레이아웃을 Flex로 바꾸고 Ajax 비동기 상품 조회 구현',
      tags: ['Vue.js', 'Express', 'MySQL', 'Ajax'],
      githubUrl: 'https://github.com/park-intae/monaming.git'
    }
  ]
} satisfies ProjectsData;
