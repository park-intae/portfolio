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
      value: '-90.7%',
      label: '번들 & 렌더링 최적화',
      iconName: 'Lighthouse',
      description: '청크 분할·비동기 CSS 적용 (947kB → 88kB, Lighthouse 99점)'
    },
    {
      id: 'metric-3',
      value: '< 100ms',
      label: '초기 응답 및 장애 폴백',
      iconName: 'Zap',
      description: '정량·AI 투트랙 분리 및 다단계 폴백 (FCP 단축 · 외부 장애 대응)'
    },
    {
      id: 'metric-4',
      value: '80~92%',
      label: '지침 기반 AI 분업 & 테스트·CI',
      iconName: 'ShieldCheck',
      description: '작업 지침으로 AI 역할을 분담하고 공용 타입(SSOT)·자동화 테스트로 검증'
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
        'Vue.js 3'
      ]
    },
    {
      categoryName: 'Back-End & Security',
      skills: [
        '*NestJS',
        '*Supabase (Edge Functions)',
        '*PostgreSQL',
        'MySQL',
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
        '*하네스 엔지니어링',
        '*AI 오케스트레이션',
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
  'React 19': { project: 'Boim / SpellBook / Portfolio', metric: '3열 SPA 캘린더 대시보드 설계 및 청크 6분할·지연 로딩(React.lazy) 적용' },
  'Next.js (App Router)': { project: 'YOGI / SpellBook', metric: '코드 문서마다 메타데이터와 sitemap·robots를 설정해 Lighthouse SEO 100점 기록' },
  'Tailwind CSS v4': { project: 'DoorFrame / SpellBook / Portfolio', metric: 'CSS 테마 변수 기반 다크/라이트 모드 대응 및 반응형 레이아웃 설계' },
  'Redux Toolkit': { project: 'DoorFrame', metric: '새 탭 진입 시 로컬 캐시를 Redux 초기 상태에 적용하고 유효 시간을 30분으로 두어 스켈레톤 노출 최소화' },
  'Zustand': { project: 'Boim / SaveIT', metric: 'localStorage/sessionStorage 분기 저장 및 도메인별 상태 분리' },
  'Vite': { project: 'Boim / DoorFrame / Portfolio', metric: '벤더 청크 6분할 및 비동기 CSS 로딩으로 메인 번들 90.7% 감축(947kB → 88kB), Lighthouse 98~99점 달성' },
  'Framer Motion': { project: 'DoorFrame / SpellBook / Portfolio', metric: '마법서 컨셉의 책장 넘김 애니메이션 및 가림막 레이어 페이드아웃 타이밍 제어' },
  'NestJS': { project: 'Boim / YOGI', metric: '정량·AI 투트랙 분리, 10초 타임아웃·재시도 제한 및 UUID 형식 400 검증 파이프라인 구축' },
  'Supabase (Edge Functions)': { project: 'DoorFrame', metric: '보안 프록시와 날씨 2차 폴백 구조를 만들어 API 키 노출과 기상청 API 장애에 대응' },
  'PostgreSQL': { project: 'Boim / YOGI', metric: 'Prisma ORM 연동 관계형 데이터베이스 스키마 모델링 및 정량 추천 쿼리 처리' },
  'Prisma': { project: 'Boim / YOGI', metric: 'NestJS·PostgreSQL 기반 타입 안전 ORM 스키마 설계 및 마이그레이션 관리' },
  'Drizzle ORM': { project: 'SpellBook', metric: 'MySQL 기반 경량 타입 안전 쿼리 빌더 및 스니펫 아카이빙 스키마 연동' },
  'REST API': { project: 'Boim / YOGI / SaveIT / Crypto.com', metric: '프론트-백엔드 API 응답 필드 규격 조율 및 10초 타임아웃·재시도 에러 핸들링 적용' },
  'Cheerio (Web Crawling)': { project: 'YOGI', metric: '우체국 공공데이터 API에 누락된 신청 URL을 일배치 크롤링으로 매칭해 가입 페이지 바로 연결' },
  'Gemini API': { project: 'Boim / YOGI / DoorFrame / SaveIT', metric: 'AI 보장 진단 및 자체 계산 엔진 전환, Top 3 JSON 스키마 고정 추천 사유 생성, AI 뉴스 요약 및 금융 명언 생성' },
  '하네스 엔지니어링': { project: 'Boim / YOGI / DoorFrame / Portfolio', metric: '작업 지침으로 AI 역할을 분담하고 공용 타입(SSOT)·자동화 테스트로 품질 관리' },
  'AI 오케스트레이션': { project: 'Boim / YOGI / Portfolio', metric: '지침 기반 AI 역할 분담·검증 파이프라인 및 다중 에이전트 협업 워크플로우 운영' },
  'Multi-stage Fallback': { project: 'Boim / YOGI / DoorFrame', metric: 'Google Gemini AI 장애 시 자체 계산 엔진 전환 및 기상청 API 2차 폴백' },
  'Two-Track Async Pattern': { project: 'YOGI', metric: 'Track 1 정량 선별(100ms 내외 즉시 렌더링)과 Track 2 LLM 추천 사유를 비동기로 분리해 체감 지연 97% 단축' },
  'Turborepo (SSOT)': { project: 'Boim / YOGI', metric: '공용 패키지 분리로 FE-BE 간 DTO를 동기화해 연동 오류를 컴파일 단계에서 방지' },
  'Vitest': { project: 'Boim / YOGI / DoorFrame / SpellBook / Portfolio', metric: '도메인 분리 설계 및 80~92% 테스트 커버리지·CI 자동화 검증' },
  'React Testing Library': { project: 'Boim / YOGI / DoorFrame / Portfolio', metric: '컴포넌트 렌더링 및 사용자 인터랙션·접근성 자동화 단위 테스트 검증' },
  'Docker & Docker Compose': { project: 'Boim / SpellBook / YOGI', metric: '컨테이너 기반 로컬·배포 데이터베이스 및 애플리케이션 실행 환경 구성' },
  'GitHub Actions CI/CD': { project: 'Boim / YOGI / Portfolio', metric: 'Lint · Test · Build 자동화 검증 및 무결점 배포 파이프라인 운영' },
  'Expo (React Native)': { project: 'Boim', metric: '모바일 앱 실행 시 뷰파인더 오토 스캐너를 통해 보험 서류를 자동 인식하고 데이터 입력 및 등록 절차를 간소화' },
  'TanStack Query': { project: 'Boim', metric: '서버 상태 캐싱 및 캘린더·차트·슬라이딩 패널 데이터 동기화' }
};
