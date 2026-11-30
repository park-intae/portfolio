# 포트폴리오 콘텐츠 업데이트 브리핑 (v3)

> **기준 문서**: `C:\Users\ParkIntae\Desktop\포트폴리오\compact\MAIN_Showcase_v3.md`  
> **업데이트 일시**: 2026-11-30

---

## 1. 수정된 파일 목록

- `src/content/data/hero.ts`
- `src/content/data/about.ts`
- `src/content/data/projects.ts`
- `src/content/data/experience.ts`
- `src/components/sections/AboutSection.tsx`
- `src/components/sections/ProjectsSection.tsx`
- `src/components/sections/ExperienceSection.tsx`

*(참고: `src/content/data/header.ts`의 연락처·GitHub·Notion 링크는 기존 내용이 기준 문서와 동일해 변경 없이 유지했습니다.)*

---

## 2. 섹션별 상세 변경 내역

### Hero (`src/content/data/hero.ts`)
- **메인 타이틀**: `화면 지연과 외부 장애를 프론트에서만 처리하지 않고, 백엔드에서도 함께 해결합니다`
- **핵심 강점 4항목**:
  1. 캘린더·차트·슬라이딩 패널을 한 화면에 묶어 페이지 이동 없는 SPA 대시보드 설계
  2. 청크 분할·지연 로딩과 로컬 캐시 선적용으로 초기 로딩 지연과 스켈레톤 노출 최소화
  3. 느린 AI 추론은 정량 계산과 비동기로 분리하고, 외부 장애 시 대체 API·자체 엔진으로 전환
  4. 모노레포 공용 타입으로 연동 오류를 잡고, 지침 기반 AI 역할 분담과 CI 테스트로 품질 관리

### About Me (`src/content/data/about.ts`, `src/components/sections/AboutSection.tsx`)
- **섹션 부제**: `정량적 성과 지표와 핵심 엔지니어링`
- **상단 핵심 성과 지표 4종 (`metrics`)**:
  - `Full-Stack` / `크로스 디바이스 풀스택 대시보드 구현` — React SPA · Expo 모바일 앱 · NestJS · PostgreSQL 전 구간 구축
  - `-90.7%` / `번들 & 렌더링 최적화` — 청크 분할·비동기 CSS 적용 (947kB → 88kB, Lighthouse 99점)
  - `< 100ms` / `초기 응답 및 장애 폴백` — 정량·AI 투트랙 분리 및 다단계 폴백 (FCP 단축 · 외부 장애 대응)
  - `80~92%` / `지침 기반 AI 분업 & 테스트·CI` — 작업 지침으로 AI 역할을 분담하고 공용 타입(SSOT)·자동화 테스트로 검증
- **Tech Stack (`techStackCategories`)**:
  - `AI & Architecture Strategy`를 `*Gemini API`, `*하네스 엔지니어링`, `*AI 오케스트레이션`, `Multi-stage Fallback`, `Two-Track Async Pattern`으로 재구성
  - 강조(`*`) 대상 조정: `Prisma`, `REST API`, `Docker & Docker Compose`, `GitHub Actions CI/CD` 강조 추가 / `TanStack Query`, `Turborepo (SSOT)` 강조 해제
- **`SKILL_PROJECT_MAP`**:
  - `MAIN_Showcase_v3.md` 본문 표현과 일치하도록 각 기술별 실전 프로젝트 적용 설명 동기화

### Projects (`src/content/data/projects.ts`, `src/components/sections/ProjectsSection.tsx`)
- **섹션 부제**: `프로젝트 제목 하단에서 구현된 웹페이지와 Github 내역, 상세 Notion 포트폴리오 링크를 확인할 수 있습니다`
- **Boim**:
  - 기간 `2026.02 - 2026.04`
  - 지표: 메인 번들 경량화 `947kB → 88kB (-90.7%)`, Lighthouse 성능 / SEO `99점 / 100점 만점`, 증권 등록 자동화 `7개 수기 입력 → 1회 스캔`
  - 핵심 성과 5항목 및 트러블슈팅(SVG 목업 SSG·6분할 청크 분할) 동기화
- **YOGI**:
  - 기간 `2026.01 - 2026.03`
  - 지표: 정량 추천 응답 시간 `100ms 내외 (TTFB 개선)`, 종합 테스트 커버리지 `92.1% (89개 전수 통과)`
  - 핵심 성과 5항목 및 트러블슈팅(10초 타임아웃·재시도 제한·스켈레톤/Fallback UI) 동기화
- **DoorFrame**:
  - 기간 `2025.10 - 2025.12`
  - 지표: Lighthouse 성능 `67점 → 98점`, FCP / LCP `0.8초 / 1.0초`, 테스트 통과율 `100% (120+ Tests)`
  - 핵심 성과 6항목 및 트러블슈팅(Vite CSR 전환·청크 분할·리소스 프리로드) 동기화
- **SpellBook**:
  - 기간 `2026.03 - 2026.04`
  - 지표: Lighthouse SEO `100점`, LCP 지표 `안정권 달성`
  - 핵심 성과 4항목 및 트러블슈팅(가림막 레이어 & 페이드 아웃 타이밍 조절) 동기화
- **SaveIT**:
  - 기간 `2024.11 - 2024.12` · 팀 프로젝트 (5인) · 담당 역할: `팀장 & 프론트엔드 리드`
  - 지표: 프로젝트 기여도 `팀장 (리딩 100%)`, 사용자 동선 편의성 `추가 클릭 없는 롤링 뷰`
  - 핵심 성과 4항목 및 트러블슈팅(Gemini 자체 명언 생성 전환) 동기화
- **Other Projects**:
  - `Bookbook` (2023.11 - 2023.12, 팀 프로젝트), `Monaming` (2023.04, 개인 프로젝트) 2개 항목 동기화

### Experience & Training (`src/content/data/experience.ts`, `src/components/sections/ExperienceSection.tsx`)
- **섹션 부제**: `인턴십 실무 경험 및 개발 교육·학력 사항입니다.`
- **포리스닥스코리아리미티드 (Crypto.com)**: 기간 `2025.08 - 2025.11` 및 주요 업무 3항목 반영
- **Training**: 더인에듀, 멀티잇, (주)구름, 광운대학교 경영학부 경영학과 항목 및 세부 설명 동기화

---

## 3. 검증 결과

| 항목 | 실행 명령어 | 결과 |
| :--- | :--- | :--- |
| Lint | `npm run lint` | **0 errors** (기존 `coverage/` 내 3 warnings) |
| Typecheck | `npx tsc --noEmit -p tsconfig.app.json` / `tsconfig.node.json` | **통과** |
| Unit / Component Test | `npx vitest run --configLoader native` | **14개 파일 / 43개 테스트 전수 통과** |

- 참고: 기본 `npm run build`(`tsc -b && vite build`) 및 `npm test` 실행 시 현재 환경의 `node_modules/.tmp`, `node_modules/.vite-temp`, `dist/assets` 경로에서 파일 쓰기/삭제 권한(`EPERM`) 제한이 발생하여, `--noEmit`과 `--configLoader native` 옵션으로 타입 체크 및 테스트를 검증했습니다. 로컬 일반 터미널에서 `npm run build`를 한 번 실행해 `dist` 번들을 갱신하시면 됩니다.
