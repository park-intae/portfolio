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
        '벤더 청크 7분할 및 비동기 CSS 로딩 파이프라인으로 메인 번들 90.7% 감축(947kB → 88kB) 및 Lighthouse 성능 96점 / 접근성·권장사항·SEO 100점 달성',
        '좌측 네비게이션 · 중앙 월간 캘린더 및 차트 · 우측 슬라이딩 패널로 페이지 이동 없이 단일 화면에서 처리하는 반응형 3열 SPA 레이아웃 설계',
        '로그인 유지 체크 여부에 따라 localStorage와 sessionStorage를 동적 분기하는 하이브리드 스토리지로 브라우저 종료 시 토큰 유지 주기 제어',
        '모바일 증권 스캔 화면에서 문서 흔들림이 멈추면 자동 촬영하고, 서버 OCR로 추출해 등록 폼 원클릭 자동 입력 구현',
        'Google Gemini 동적 모델 탐색 기반 최신 모델 → 하위 모델 재시도 → 자체 규칙 엔진으로 자동 전환되는 3단계 하이브리드 진단 및 KST 자정 알림 배치 구현'
      ],
      metrics: [
        { label: '메인 번들 경량화', value: '947kB → 88kB (-90.7%)' },
        { label: 'Lighthouse 성능 / 접근성·SEO', value: '96점 / 100점 만점' },
        { label: '증권 등록 자동화', value: '7개 수기 입력 → 1회 스캔' }
      ],
      troubleshooting: {
        problem: '초기 메인 번들에 차트와 진단 컴포넌트가 한꺼번에 묶여 있어 초기 진입이 느리고, CSS 렌더링이 456ms 차단됨',
        cause: 'Recharts와 우측 패널 컴포넌트를 엔트리 파일에서 바로 불러오면서 첫 화면에 당장 필요 없는 코드까지 함께 다운로드함',
        solution: '벤더를 7개 청크로 나누고 차트·AI 리포트는 지연 로딩(React.lazy)으로 분리하며, 비동기 CSS 로딩과 100% 인라인 SVG 랜딩 목업으로 초기 진입 지연 해소'
      },
      optimizationImpact: {
        before: '단일 번들 947kB (456ms 차단)',
        after: '청크 7분할 · 비동기 CSS 및 인라인 SVG 목업 (88kB)',
        impact: '번들 90.7% 경량화 · 렌더링 차단 해소'
      }
    },
    {
      id: 'project-1',
      title: 'YOGI',
      subtitle: 'AI 기반 맞춤형 알뜰폰 요금제 진단 및 추천 서비스',
      description: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      detailedDescription: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      tags: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Prisma', 'Turborepo', 'Gemini API', 'Vitest'],
      imageUrl: './images/YOGI_1.webp',
      demoUrl: 'https://project-yogi-frontend.vercel.app/',
      githubUrl: 'https://github.com/park-intae/Project-YOGI',
      notionUrl: 'https://app.notion.com/p/shmellang/YOGI-39eb99225a2b8003a959c4ee8dea3804',
      period: '2026.01 - 2026.03',
      teamType: 'solo',
      contribution: '우체국 알뜰폰 공공데이터와 사용자의 통신 소비 패턴을 분석해 최적의 요금제를 진단·추천하고 가입 페이지까지 연결하는 모노레포 웹 서비스입니다.',
      highlights: [
        '투트랙 전략으로 정량 선별과 LLM 추천 사유를 분리해 비동기 렌더링, AI 장애 시에도 화면 레이아웃 유지',
        '프롬프트에 Top 3 요금제 데이터만 전달하고 응답을 JSON 스키마로 고정해 LLM 환각 방지',
        '우체국 공공데이터 API에 신청 URL 정보가 없어 Node.js 배치 크롤링으로 사용자가 바로 신청 페이지로 이동할 수 있게 구현',
        '공용 패키지 분리로 FE-BE 간 DTO를 동기화해 타입 불일치 오류를 컴파일 단계에서 방지',
        '잘못된 비회원 세션 ID로 인한 500 에러를 막기 위해, 요청 단계에서 UUID 형식을 검증해 400으로 걸러내도록 처리'
      ],
      metrics: [
        { label: '정량 추천 응답 (Track 1)', value: '100ms 내외 즉시 렌더링' },
        { label: 'LLM 추론 최적화 (Track 2)', value: 'Top 3 선별 주입 · JSON 고정' },
        { label: '공공데이터 누락 보완', value: '가입 URL 일배치 크롤링 매칭' }
      ],
      troubleshooting: {
        problem: '외부 공공 API나 LLM 응답이 늦어지거나 실패하면 렌더링 과정에 병목이 발생해 화면 전체가 멈춘 것처럼 보임',
        cause: '외부 API와 LLM 호출이 끝날 때까지 기다리는 구조적 문제로 인해 응답 지연이 그대로 화면 로딩 지연으로 이어짐',
        solution: 'BE에 10초 타임아웃 및 자동 재시도 횟수 제한 적용, FE에 스켈레톤 UI 도입 및 재시도 가능한 Fallback UI를 제작해 지연 시 대응'
      },
      optimizationImpact: {
        before: '외부 API · LLM 지연 시 화면 멈춤',
        after: '10초 타임아웃 · 스켈레톤 및 Fallback UI',
        impact: '응답 지연 시 화면 멈춤 방지 및 재시도 동선 확보'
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
        '확장 프로그램 환경에 맞춰 Vite CSR로 전환하고 번들을 경량화해 Lighthouse 98점(FCP 0.8s, LCP 1.0s) 달성',
        '새 탭 진입 시 로컬 캐시를 Redux 초기 상태에 적용하고 유효 시간을 30분으로 두어 스토리지 페칭 중의 스켈레톤 노출 시간을 최소화',
        'Supabase Edge Functions로 보안 프록시와 날씨 2차 폴백 구조를 만들어 API 키 노출과 기상청 API 장애에 대응',
        '거래 체결 시 자동 갱신으로 인한 웹소켓 중복 연결 요청을 최소화하기 위해 싱글톤 웹소켓(Pub/Sub) 및 300ms 배치 갱신 적용',
        '위젯 내부를 스크롤할 때 바깥 캐러셀까지 함께 넘어가지 않도록 이벤트 버블링을 막아 영역별로 동작을 분리',
        'chrome.identity 기반 자동 로그인과 여러 탭 간 로그인 상태 공유를 구현하고, 게스트 데이터의 자동 이전 지원'
      ],
      metrics: [
        { label: 'Lighthouse 성능', value: '67점 → 98점' },
        { label: 'FCP / LCP', value: '0.8초 / 1.0초' },
        { label: '새 탭 초기 데이터 로딩', value: '30분 로컬 캐시 선적용 (스켈레톤 최소화)' }
      ],
      troubleshooting: {
        problem: 'Next.js SSR 환경에서 Chrome Storage 하이드레이션 불일치 오류가 나고, 무거운 번들로 인해 Lighthouse 성능이 67점에 그침',
        cause: '서버 렌더링 시점에는 브라우저의 Chrome Storage에 접근할 수 없고, 확장 프로그램에 불필요한 Next.js 번들과 외부 폰트를 불러와 초기 로딩이 지연됨',
        solution: '확장 프로그램 환경에 맞는 경량 Vite CSR 구조로 전환하고, 청크 분할과 핵심 리소스 프리로드를 적용해 성능 98점 기록'
      },
      optimizationImpact: {
        before: 'Next.js SSR (67점)',
        after: 'Vite CSR & SWR 캐시 98점',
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
        '긴 카테고리명이 캘린더 칸을 벗어나지 않도록 호버 시 슬라이드 애니메이션 적용',
        '랜딩 페이지에 금융 명언이 흐르는 가로 스크롤(Marquee) 텍스트 애니메이션 구현',
        'Zustand로 도메인별 상태를 분리해 일별 지출·저축 내역 CRUD와 통계 그래프를 연동'
      ],
      metrics: [
        { label: '프로젝트 기여도', value: '팀장 (리딩 100%)' },
        { label: '사용자 동선 편의성', value: '추가 클릭 없는 롤링 뷰' }
      ],
      troubleshooting: {
        problem: 'HTTPS 배포 환경에서 HTTP 기반 외부 금융 명언 API 연동 시 Mixed Content 차단 및 CORS 에러 발생',
        cause: '외부 명언 서버가 HTTPS와 CORS를 지원하지 않아 브라우저 보안 정책에 의해 요청이 차단됨',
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
