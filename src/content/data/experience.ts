import type { ExperienceData } from '../../types/portfolio';

export const experienceContent: ExperienceData = {
  experiences: [
    {
      id: 'exp-1',
      title: '프론트엔드 개발자 (인턴)',
      organization: '포리스닥스코리아리미티드 (Crypto.com)',
      period: '2025.08 - 2025.11',
      description: [
        '사내 거래소 프로토타입(Crypto.mini.X)의 Vue 3 및 Tailwind CSS 기반 반응형 UI 컴포넌트 모듈화',
        '회원가입 및 프로필 관리 페이지의 사용자 흐름 분석을 통한 UX 개선 및 폼 입력 유효성 검증 설계',
        '백엔드 RESTful API 설계 과정에 참여하여 로그인·개인정보 조회 API의 응답 필드 규격 조율'
      ]
    }
  ],
  trainings: [
    {
      id: 'trn-1',
      title: '핀테크 산업 웹퍼블리셔 & UI 개발 전문가 과정',
      institution: '더인에듀 (한국핀테크지원센터 & 서울시 주관)',
      period: '2025.05 - 2025.08',
      certificateOrNote: '수료 및 공로상 수상',
      description: [
        '웹 표준·접근성을 준수한 시맨틱 마크업과 디바이스별 반응형 그리드 레이아웃을 직접 제작',
        '금융·핀테크 도메인 화면의 컴포넌트 단위 UI 구조화 및 인터랙션 구현 실습'
      ]
    },
    {
      id: 'trn-2',
      title: '백엔드 개발자 부트캠프 (Java/Spring)',
      institution: '멀티잇',
      period: '2023.07 - 2023.12',
      certificateOrNote: '수료',
      description: [
        'Java·Spring 기반 RESTful API 서버를 구축하고 MySQL 관계형 데이터베이스 스키마를 직접 설계',
        '팀 프로젝트 팀장을 맡아 일정 관리, Git 브랜치 전략 운영 및 프론트-백엔드 연동 주도'
      ]
    },
    {
      id: 'trn-3',
      title: '풀스택 기초 - 자바스크립트로 시작하기',
      institution: '(주)구름',
      period: '2023.02 - 2023.04',
      certificateOrNote: '수료',
      description: [
        'JavaScript 실행 컨텍스트·이벤트 루프 등 비동기 동작 원리와 DOM 조작 기초를 익힘'
      ]
    },
    {
      id: 'trn-4',
      title: '경영학부 경영학과',
      institution: '광운대학교',
      period: '2015.03 - 2023.08',
      certificateOrNote: '졸업 및 운경장학상 수상',
      description: [
        '소비자 행동 분석과 데이터 기반 의사결정을 전공하며, 사용자 이탈을 줄이는 화면 흐름 설계의 기반을 다짐'
      ]
    }
  ]
} satisfies ExperienceData;
