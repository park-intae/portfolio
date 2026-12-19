import type { ExperienceData } from '../../types/portfolio';

export const experienceContent: ExperienceData = {
  experiences: [
    {
      id: 'exp-1',
      title: '프론트엔드 개발자 (인턴)',
      organization: '포리스닥스코리아리미티드 (Crypto.com)',
      period: '2025.08 - 2025.11',
      description: [
        '사내 거래소 프로토타입(Crypto.mini.X)의 로그인 및 개인 정보 대시보드 개발',
        '크로스 도메인 인증 쿠키 누락 해결로 2FA 로그인 흐름 안정화: 프론트엔드와 인증 서버 도메인이 분리된 환경에서 인증 쿠키 포함 요청과 보호 라우트 세션 동기화를 적용해 2FA 이탈 방지',
        '로그인·개인정보 UI 모듈화 및 API 응답 규격 조율: Vue 3 디자인 토큰 기반 UI 모듈화와 백엔드 API 응답 필드 규격 합의로 폼 검증 연동 오류 방지'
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
        '반응형 웹 표준 및 인터랙션 구현 중심의 실무 퍼블리싱 역량 심화',
        '다중 뷰포트 그리드 구축 및 UI 구조화 훈련 수료'
      ]
    },
    {
      id: 'trn-2',
      title: '백엔드 개발자 부트캠프 (Java/Spring)',
      institution: '멀티잇',
      period: '2023.07 - 2023.12',
      certificateOrNote: '수료',
      description: [
        'RESTful API 아키텍처 및 RDB 스키마 모델링 학습',
        '팀장으로서 WBS 일정 관리 및 협업 프로세스 조율'
      ]
    },
    {
      id: 'trn-3',
      title: '풀스택 기초 - 자바스크립트로 시작하기',
      institution: '(주)구름',
      period: '2023.02 - 2023.04',
      certificateOrNote: '수료',
      description: [
        'JavaScript 코어 동작 메커니즘 및 이벤트 루프 기반 비동기 런타임 학습',
        '웹 표준 기초 확립'
      ]
    },
    {
      id: 'trn-4',
      title: '경영학부 경영학과',
      institution: '광운대학교',
      period: '2015.03 - 2023.08',
      certificateOrNote: '졸업 및 운경장학상 수상',
      description: [
        '소비자 행동 분석 및 데이터 기반 의사결정 이론 이수',
        '마케팅 관점의 사용자 전환율 및 이탈 요인 분석 학습'
      ]
    }
  ]
} satisfies ExperienceData;
