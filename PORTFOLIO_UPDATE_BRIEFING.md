# 포트폴리오 콘텐츠 업데이트 브리핑 (v3)

> **기준 문서**: `C:\Users\pit19\OneDrive\바탕 화면\포트폴리오\compact\MAIN_Showcase_v3.md`  
> **업데이트 일시**: 2026-11-28

---

## 1. 수정된 파일 목록

- `src/content/data/hero.ts`
- `src/content/data/about.ts`
- `src/content/data/projects.ts`
- `src/content/data/experience.ts`

*(참고: `src/content/data/header.ts`의 연락처·GitHub·Notion 링크는 기존 내용이 기준 문서와 동일해 변경 없이 유지했습니다.)*

---

## 2. 섹션별 상세 변경 내역

### Hero (`src/content/data/hero.ts`)
- **메인 타이틀**: `설계적 관점에서 UX의 병목을 해결하고, 구조적 검증으로 서비스 안정성을 확보합니다`
- **핵심 강점 4항목**:
  1. 단일 화면에서 데이터(캘린더, 슬라이딩 패널, 차트 등) 탐색을 끝낼 수 있는 대시보드형 SPA 제작
  2. 초기 렌더링 시간 단축을 위해 청크 분할, 비동기 CSS 로딩, 로컬 캐시 동기 주입으로 진입 지연과 스켈레톤 깜빡임을 최소화
  3. 구조적 해결책(비동기 투 트랙 분리, 자체 크롤러, 다단계 폴백 구조 등)을 통해 AI 및 외부 API 장애로 인한 클라이언트 지연 해결
  4. FE-BE 공용 타입 패키지로 런타임 에러를 차단하고, AI를 활용해 배포 단계에서 CI 검증을 수행

### About Me (`src/content/data/about.ts`)
- **상단 핵심 성과 지표 4종 (`metrics`)**:
  - `크로스 디바이스` / `풀스택 대시보드 구현` — React SPA · Expo 모바일 앱 · NestJS · PostgreSQL 전 구간 구축
  - `-90.7%` / `번들 & 렌더링 최적화` — 청크 분할·비동기 CSS 적용 (947kB → 88kB, Lighthouse 99점)
  - `< 100ms` / `외부 요소 지연 격리` — 정량·AI 투트랙 분리 및 다단계 폴백 (FCP 단축 · 외부 장애 격리)
  - `80~92%` / `Test 커버리지 및 CI` — FE-BE 공용 타입(SSOT) 및 자동화 테스트 적용
- **Tech Stack (`techStackCategories`)**:
  - `AI & Architecture Strategy`를 `*Gemini API`, `*하네스 엔지니어링`, `*AI 오케스트레이션`, `Multi-stage Fallback`, `Two-Track Async Pattern`으로 재구성
  - 강조(`*`) 대상 조정: `Prisma`, `REST API`, `Docker & Docker Compose`, `GitHub Actions CI/CD` 강조 추가 / `TanStack Query`, `Turborepo (SSOT)` 강조 해제
- **`SKILL_PROJECT_MAP`**:
  - `하네스 엔지니어링`, `AI 오케스트레이션`, `Prisma`, `REST API` 매핑 추가
  - 최신 수치(Lighthouse 99점, Boim 416개 / FE 211개, DoorFrame 120+) 반영

### Projects (`src/content/data/projects.ts`)
- **Boim**:
  - 기간 `2026.02 - 2026.04`로 변경
  - Lighthouse 성능 `99점 / 100점 만점`, 전사 테스트 `416개 전수 통과 (FE 211개)`로 업데이트
  - 3열 SPA 레이아웃, 자동 로그인 분기(`localStorage`/`sessionStorage`), 모바일 뷰파인더 오토 스캐너 OCR, Gemini 장애 시 자체 계산 엔진 폴백, SVG 목업 SSG 트러블슈팅 반영
- **YOGI**:
  - 기간 `2026.01 - 2026.03`으로 변경
  - Top3 기반 JSON 스키마 프롬프트 고정(환각 방지), Node.js 배치 크롤링, 공용 패키지 DTO 동기화, UUID 400 검증 및 10초 타임아웃·재시도·Fallback UI 트러블슈팅 반영
- **DoorFrame**:
  - 기간 `2025.10 - 2025.12`로 변경
  - 테스트 통과율 `100% (120+ Tests)` 반영
  - 로컬 캐시 Redux 초기 주입(30분), Supabase Edge Functions 보안 프록시·날씨 2차 폴백, 싱글톤 웹소켓(Pub/Sub)·300ms 배치 갱신, 캐러셀 이벤트 버블링 차단, `chrome.identity` 무팝업 자동 로그인 및 게스트 데이터 이전 반영
- **SpellBook**:
  - 3D 책장 넘김 애니메이션, 문서별 메타데이터·sitemap/robots 기반 SEO 100점, URL 쿼리 필터 유지, 확장자별(`.ts`, `.tsx`, `.js`) 다운로드 및 가림막 레이어 페이드아웃 트러블슈팅 반영
- **SaveIT**:
  - 기간 `2024.11 - 2024.12`로 변경
  - 5인 팀장 & FE 리드 기여 범위(기획·WBS, API 규격 조율, 일별 지출 CRUD·캘린더·통계 UI) 및 롤링 데이트·호버 슬라이드·Marquee·Gemini 자체 명언 생성 전환 트러블슈팅 반영
- **Other Projects**:
  - `Bookbook` (2023.11 - 2023.12), `Monaming` (2023.04) 2개 항목으로 정리

### Experience & Training (`src/content/data/experience.ts`)
- **포리스닥스코리아리미티드 (Crypto.com)**: 기간 `2025.08 - 2025.11`로 수정 및 업무 항목 3개로 정리
- **광운대학교 경영학부 경영학과**: 두 번째 설명을 `마케팅 관점의 사용자 전환율 및 이탈 요인 분석 학습`으로 수정

---

## 3. 검증 결과

| 항목 | 실행 명령어 | 결과 |
| :--- | :--- | :--- |
| Lint | `npm run lint` | **0 errors** (기존 `coverage/` 내 3 warnings) |
| Typecheck | `npx tsc --noEmit -p tsconfig.app.json` / `tsconfig.node.json` | **통과** |
| Unit / Component Test | `npx vitest run --configLoader native` | **14개 파일 / 43개 테스트 전수 통과** |

- 참고: 기본 `npm run build`(`tsc -b && vite build`) 및 `npm test` 실행 시 현재 환경의 `node_modules/.tmp`, `node_modules/.vite-temp`, `dist/assets` 경로에서 파일 쓰기/삭제 권한(`EPERM`) 제한이 발생하여, `--noEmit`과 `--configLoader native` 옵션으로 타입 체크 및 테스트를 검증했습니다. 로컬 일반 터미널에서 `npm run build`를 한 번 실행해 `dist` 번들을 갱신하시면 됩니다.
