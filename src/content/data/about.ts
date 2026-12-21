import type { AboutData } from '../../types/portfolio';

export const aboutContent: AboutData = {
  metrics: [
    {
      id: 'metric-1',
      value: 'Full-Stack',
      label: '크로스 디바이스 풀스택 대시보드 구현',
      iconName: 'Layers',
      description: 'React SPA · Expo 모바일 앱 · NestJS · PostgreSQL 전 구간 구축'
    },
    {
      id: 'metric-2',
      value: '-54.7%',
      label: '초기 번들 & 렌더링 최적화',
      iconName: 'Lighthouse',
      description: '청크 분할·비동기 CSS·로컬 웹폰트 (Fast 3G -51.9%, Lighthouse 96~98점)'
    },
    {
      id: 'metric-3',
      value: '< 100ms',
      label: '초기 응답 및 장애 폴백',
      iconName: 'Zap',
      description: '정량·AI 투트랙 분리 및 다단계 폴백 (토큰 -64.8% · 환각률 0% · p95 -64~68%)'
    },
    {
      id: 'metric-4',
      value: '81~92%',
      label: '테스트 커버리지 & CI',
      iconName: 'ShieldCheck',
      description: '역할 분리 지시로 AI 품질을 통제하고 공용 타입(SSOT)·자동화 테스트로 검증'
    }
  ],
  techStackCategories: [
    {
      categoryName: 'Front-End',
      skills: [
        '*TypeScript',
        '*React 19',
        '*Next.js (App Router)',
        'TanStack Query',
        '*Tailwind CSS v4',
        '*Redux Toolkit',
        '*Zustand',
        'Expo (React Native)',
        'Vite',
        'Framer Motion',
        'Chart.js',
        'Vue 3'
      ]
    },
    {
      categoryName: 'Back-End & Security',
      skills: [
        '*NestJS',
        '*Supabase (Edge Functions)',
        '*PostgreSQL',
        'MySQL',
        '*Redis (ioredis)',
        '*Prisma',
        'Drizzle ORM',
        '*REST API',
        'Cheerio (Web Crawling)'
      ]
    },
    {
      categoryName: 'AI & Architecture Strategy',
      skills: [
        '*Gemini API',
        'Structured Output',
        '정량 Eval',
        'Multi-stage Fallback',
        'Two-Track Async Pattern'
      ]
    },
    {
      categoryName: 'DevOps & Testing',
      skills: [
        'Turborepo (SSOT)',
        '*Vitest',
        '*React Testing Library',
        '*Playwright',
        '*k6',
        '*Docker & Docker Compose',
        '*GitHub Actions CI/CD',
        'Git',
        'Figma'
      ]
    }
  ]
} satisfies AboutData;

export const SKILL_PROJECT_MAP: Record<string, { project: string; metric: string }> = {
  'TypeScript': { project: 'Boim / YOGI / DoorFrame / SpellBook / SaveIT', metric: '모노레포 공용 타입 패키지로 FE-BE 간 DTO를 동기화해 타입 불일치 오류를 컴파일 단계에서 방지' },
  'React 19': { project: 'Boim / SpellBook / Portfolio', metric: '3열 SPA 캘린더 대시보드 설계 및 청크 분할·지연 로딩(React.lazy) 적용' },
  'Next.js (App Router)': { project: 'YOGI / SpellBook', metric: '코드 문서마다 메타데이터와 sitemap·robots를 설정해 Lighthouse SEO 100점 기록' },
  'Tailwind CSS v4': { project: 'DoorFrame / SpellBook / Portfolio', metric: 'CSS 테마 변수 기반 다크/라이트 모드 대응 및 반응형 레이아웃 설계' },
  'Redux Toolkit': { project: 'DoorFrame', metric: '새 탭 진입 시 로컬 캐시를 Redux 초기 상태에 동기 주입하고 30분 SWR 패턴을 적용해 스켈레톤 대기 해소' },
  'Zustand': { project: 'Boim / SaveIT', metric: 'localStorage/sessionStorage 분기 저장 및 도메인별 상태 분리' },
  'Vite': { project: 'Boim / DoorFrame / Portfolio', metric: '청크 분할·지연 로딩·비동기 CSS·로컬 웹폰트 적용으로 초기 JS 54.7% 분리(Fast 3G -51.9%), Lighthouse 96~98점 달성' },
  'Framer Motion': { project: 'DoorFrame / SpellBook / Portfolio', metric: '마법서 컨셉의 책장 넘김 애니메이션 및 가림막 레이어 페이드아웃 타이밍 제어' },
  'Vue 3': { project: 'Crypto.com (인턴)', metric: 'Vue 3 디자인 토큰 기반 로그인·개인정보 UI 모듈화로 폼 검증 연동 오류 방지' },
  'NestJS': { project: 'Boim / YOGI', metric: '정량·AI 투트랙 분리, KST 자정 500건 청크 알림 배치 및 UUID v4 검증 파이프라인 구축' },
  'Supabase (Edge Functions)': { project: 'DoorFrame', metric: '서버리스 보안 프록시와 인메모리 캐싱, 2.5초 타임아웃 대체 기상 API 전환으로 외부 장애 대응' },
  'PostgreSQL': { project: 'Boim / YOGI', metric: 'Prisma ORM 연동 스키마 모델링 및 단일 중첩 쿼리 통합·인덱스 최적화로 p95 64~68% 단축' },
  'Redis (ioredis)': { project: 'YOGI', metric: 'k6 50 VUs 부하 테스트 기반 Redis 캐싱 적용으로 조회 p95 64~68% 단축(에러율 0.00%)' },
  'Prisma': { project: 'Boim / YOGI', metric: 'NestJS·PostgreSQL 기반 타입 안전 ORM 스키마 설계 및 마이그레이션 관리' },
  'Drizzle ORM': { project: 'SpellBook', metric: 'MySQL 기반 경량 타입 안전 쿼리 빌더 및 스니펫 아카이빙 스키마 연동' },
  'REST API': { project: 'Boim / YOGI / SaveIT / Crypto.com', metric: '프론트-백엔드 API 응답 필드 규격 조율 및 10초 타임아웃·지수 백오프 에러 핸들링 적용' },
  'Cheerio (Web Crawling)': { project: 'YOGI', metric: '우체국 공공데이터 API의 신청 URL 누락을 일배치 웹 크롤링으로 수집·매칭해 가입 신청까지 동선 연결' },
  'Gemini API': { project: 'Boim / YOGI / DoorFrame / SaveIT', metric: '3단계 AI 폴백(중복 호출 66.7% 방지·API -28.6%), Top 3 JSON 스키마 고정 추천 사유 생성 및 뉴스 요약·금융 피드백' },
  'Structured Output': { project: 'YOGI', metric: 'Top 3 핵심 필드만 전달 및 JSON 스키마 고정으로 호출당 토큰 64.8%(세션 80.1%) 절감 및 환각률 0.00% 달성' },
  '정량 Eval': { project: 'YOGI', metric: '20개 시나리오 정량 Eval과 센티넬 전처리·경량 모델 폴백으로 환각률 23.53% → 0.00% 및 응답 지연 77.2% 개선' },
  'Multi-stage Fallback': { project: 'Boim / YOGI / DoorFrame', metric: '최신 Gemini → 하위 모델 → 자체 규칙 엔진 3단계 폴백 및 2.5초 타임아웃 대체 기상 API 전환' },
  'Two-Track Async Pattern': { project: 'YOGI', metric: '정량 선별(100ms 이내)과 LLM 추천 사유를 비동기로 분리해 초기 응답 100ms대 달성' },
  'Turborepo (SSOT)': { project: 'Boim / YOGI', metric: '공용 타입 패키지로 빌드 타임 스펙을 검증해 FE-BE 연동 오류를 컴파일 단계에서 방지' },
  'Vitest': { project: 'Boim / YOGI / DoorFrame / SpellBook / Portfolio', metric: '도메인 순수 모듈 분리 및 81~92% 테스트 커버리지(Boim 531개, DoorFrame 128개, YOGI 89개 전수 통과)' },
  'React Testing Library': { project: 'Boim / YOGI / DoorFrame / Portfolio', metric: '컴포넌트 렌더링 및 사용자 인터랙션·접근성 자동화 단위 테스트 검증' },
  'Playwright': { project: 'YOGI', metric: 'API 모킹 E2E(핵심·폴백 플로우)·@axe-core/playwright 접근성(위반 0건)·Docker Linux 시각 회귀 자동화를 CI(5.6초) 및 AGENTS.md QA 하네스에 연결' },
  'k6': { project: 'YOGI', metric: '50 VUs 동시 부하 테스트 기반 단일 중첩 쿼리 통합·인덱스·Redis 캐싱으로 조회 p95 64~68% 단축' },
  'Docker & Docker Compose': { project: 'Boim / SpellBook / YOGI', metric: '외부 격리 CI·Docker 컨테이너 기반 로컬·배포 데이터베이스 및 실행 환경 구성' },
  'GitHub Actions CI/CD': { project: 'Boim / YOGI / Portfolio', metric: 'Lint · Test · Build 자동화 검증 및 무결점 배포 파이프라인 운영' },
  'Expo (React Native)': { project: 'Boim', metric: '문서 흔들림 감지 자동 촬영과 서버 OCR 정규식·날짜 범위 보정을 연결해 1회 스캔으로 7개 항목 자동 입력' },
  'TanStack Query': { project: 'Boim', metric: '무효화 연동 30분 TTL 캐시·동시 요청 병합 및 캘린더·차트·슬라이딩 패널 데이터 동기화' }
};
