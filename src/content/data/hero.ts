import type { HeroData } from '../../types/portfolio';

export const heroContent: HeroData = {
  title: '화면 지연과 외부 장애를 프론트에서만 처리하지 않고, 백엔드에서도 함께 해결합니다',
  strengths: [
    '캘린더·차트·슬라이딩 패널을 한 화면에 묶어 페이지 이동 없는 SPA 대시보드 설계',
    '청크 분할·지연 로딩과 로컬 캐시 선적용으로 초기 로딩 지연과 스켈레톤 노출 최소화',
    'JSON 스키마 고정으로 LLM 환각을 줄이고, 정량·AI 비동기 분리 및 다단계 폴백 설계',
    '모노레포 공용 타입과 CI 테스트, 하네스 규칙으로 AI 코딩 품질과 배포 안정성 검증'
  ]
} satisfies HeroData;
