import type { HeroData } from '../../types/portfolio';

export const heroContent: HeroData = {
  title: '실사용의 불편함을 화면부터 서버까지 파고들어 구조적으로 해결합니다',
  strengths: [
    '캘린더·차트·슬라이딩 패널을 한 화면에 묶어 페이지 이동 없는 SPA 대시보드 설계',
    '청크 분할·지연 로딩과 로컬 캐시 선적용으로 초기 로딩 지연과 스켈레톤 노출 최소화',
    '느린 AI 추론은 정량 계산과 비동기로 분리하고, 외부 장애 시 대체 API·자체 엔진으로 전환',
    '모노레포 공용 타입으로 연동 오류를 잡고, 역할 분리 지시와 단계별 작업 순서 및 CI 테스트로 품질 통제'
  ]
} satisfies HeroData;
