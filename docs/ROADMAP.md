# Notion 견적서 뷰어 개발 로드맵

Notion에서 작성한 견적서를 클라이언트에게 웹 링크로 공유하고 PDF로 다운받을 수 있게 하는 MVP 서비스

## 개요

**Notion 견적서 뷰어**는 1인 개발자/프리랜서(관리자)가 Notion에서 관리하는 견적서를 클라이언트(비로그인)에게 간편하게 공유할 수 있도록 다음 기능을 제공합니다:

- **Notion DB 연동 (F001)**: Notion API를 통해 견적서 데이터를 실시간으로 조회
- **견적서 웹 뷰 (F002)**: 고유 URL로 접근하는 클라이언트용 견적서 상세 페이지
- **PDF 다운로드 (F003)**: html2canvas + jsPDF 기반 클라이언트 사이드 PDF 변환 및 다운로드
- **공유 링크 생성 (F004)**: Notion 페이지 ID 기반 고유 URL 생성 및 클립보드 복사
- **관리자 인증 (F010)**: iron-session 기반 단일 관리자 계정 로그인
- **견적서 목록 조회 (F011)**: 관리자 전용 견적서 목록 표시 및 상태별 필터링
- **링크 유효성 검사 (F012)**: 존재 여부, 유효기간, Draft 상태 차단

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router) + TypeScript 5 + React 19 |
| 스타일링 | TailwindCSS v4 + shadcn/ui + Lucide React |
| 데이터 소스 | @notionhq/client v5 (서버 사이드 전용) |
| 인증 | iron-session (환경변수 기반 단일 관리자 계정) |
| PDF 생성 | html2canvas + jsPDF (클라이언트 사이드) |
| 배포 | Vercel |
| 패키지 관리 | pnpm |

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성
   - 명명 형식: `XXX-description.md` (예: `001-setup.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)
   - 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조

3. **작업 구현**
   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 테스트 수행 필수
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 Playwright MCP를 사용한 E2E 테스트 실행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 체크 표시로 마킹

---

## 개발 단계

### Phase 1: 애플리케이션 골격 구축 -- 완료

> 전체 라우트 구조, 타입 정의, 공통 유틸리티, 레이아웃 컴포넌트의 골격을 완성하는 단계

- **Task 000: 환경변수 설정 (.env.local 생성 및 Notion API 키 설정)** -- 완료
  - [x] `.env.local` 파일 생성 (`.env.local.example` 참고)
  - [x] `NOTION_API_KEY` 설정 (Notion 통합 페이지에서 발급)
  - [x] `NOTION_DATABASE_ID` 설정 (Invoices DB ID)
  - [x] `ADMIN_ID` / `ADMIN_PASSWORD` 설정 (관리자 로그인 계정)
  - [x] `SESSION_SECRET` 설정 (32자 이상 랜덤 문자열)
  - [x] `NEXT_PUBLIC_BASE_URL` 설정 (로컬: `http://localhost:3000`)
  - [x] `.env.local.example` 파일 생성 (팀 공유용 템플릿, 실제 값 제외)
  - [x] `.gitignore`에 `.env.local` 포함 여부 확인 (`.env*` 패턴으로 커버)

- **Task 001: 프로젝트 초기 설정 및 라우트 구조 생성** -- 완료
  - [x] Next.js 16 App Router 기반 전체 라우트 구조 생성
  - [x] 페이지 파일 생성: `/`, `/login`, `/admin`, `/quote/[id]`
  - [x] API 라우트 파일 생성: `/api/quotes/[id]`, `/api/auth/login`, `/api/auth/logout`, `/api/admin/quotes`
  - [x] 루트 레이아웃 (`layout.tsx`) 구현 - ThemeProvider, Toaster, 메타데이터 설정
  - [x] `/` 경로에서 `/admin`으로 리디렉션 설정

- **Task 002: 타입 정의 및 유틸리티 함수 구현** -- 완료
  - [x] `Quote`, `QuoteListItem`, `LineItem`, `QuoteStatus` 타입 정의 (`src/types/quote.ts`)
  - [x] `QuoteErrorCode`, `QuoteErrorResponse` 타입 정의
  - [x] `cn()` 클래스 병합 유틸리티 (`src/lib/utils.ts`)
  - [x] `formatDate()` 한국어 날짜 포맷 함수
  - [x] `formatCurrency()` 원화 통화 포맷 함수
  - [x] `truncateText()` 텍스트 절단 유틸리티

- **Task 003: 공통 레이아웃 및 UI 컴포넌트 라이브러리 구축** -- 완료
  - [x] shadcn/ui 기반 공통 컴포넌트 설치 (Button, Card, Input, Label, Badge, Tabs, Dialog 등)
  - [x] 레이아웃 컴포넌트 골격: Header, Footer, MainLayout (`src/components/layout/`)
  - [x] 공통 컴포넌트 골격: PageHeader, SectionContainer, ThemeToggle (`src/components/common/`)
  - [x] 커스텀 훅: useDebounce, useLocalStorage, useMediaQuery (`src/hooks/`)

### Phase 2: UI/UX 완성 (더미 데이터 활용) ✅ (Task 004~006-1 완료)

> 모든 페이지의 UI를 완성하고, 하드코딩된 더미 데이터로 사용자 플로우를 검증하는 단계

- **Task 004: 로그인 페이지 UI 구현** ✅ - 완료
  - ✅ 관련 기능: `F010`
  - ✅ 관련 파일: `src/app/login/page.tsx`, 신규 `src/components/login-form.tsx`
  - ✅ LoginForm 클라이언트 컴포넌트 분리 및 구현
  - ✅ ID/PW 입력 필드 (shadcn/ui Input, Label 활용)
  - ✅ 로그인 버튼 UI 및 로딩 상태 표시
  - ✅ 로그인 실패 시 에러 메시지 UI
  - ✅ 이미 로그인된 상태에서 접근 시 `/admin` 리디렉션 처리
  - ✅ 반응형 디자인 (모바일 최적화)

- **Task 005: 견적서 목록 페이지 UI 구현** ✅ - 완료
  - ✅ 관련 기능: `F004`, `F011`
  - ✅ 관련 파일: `src/app/admin/page.tsx`, 신규 `src/components/quote-table.tsx`
  - ✅ QuoteTable 클라이언트 컴포넌트 구현 (더미 데이터 사용)
  - ✅ 테이블 컬럼: 프로젝트명, 클라이언트명, 상태(Badge), 총액, 유효기간
  - ✅ 상태별 필터 탭 (전체 / Draft / Sent / Accepted / Rejected) - shadcn/ui Tabs 활용
  - ✅ 각 행의 "링크 복사" 버튼 UI 및 클립보드 복사 + 토스트 알림
  - ✅ 로그아웃 버튼 UI
  - ✅ 빈 상태(Empty State) 처리
  - ✅ 반응형 디자인 (모바일에서 카드 뷰 전환 고려)

- **Task 006: 견적서 상세 페이지 UI 구현** ✅ - 완료
  - ✅ 관련 기능: `F002`, `F012`
  - ✅ 관련 파일: `src/app/quote/[id]/page.tsx`, 신규 `src/components/quote-document.tsx`
  - ✅ QuoteDocument 컴포넌트 구현 (PDF 캡처 대상 영역)
  - ✅ 견적서 헤더: 프로젝트명, 클라이언트명, 발행일, 유효기간
  - ✅ LineItem 테이블: 항목명, 수량, 단가(formatCurrency), 금액
  - ✅ 총액 합계 표시
  - ✅ Noto Sans KR 폰트 적용 (한글 PDF 깨짐 방지)
  - ✅ PDF 다운로드 버튼 UI (자리 표시, 기능은 Phase 4에서 구현)
  - ✅ 오류 유형별 안내 페이지 UI (NOT_FOUND / EXPIRED / UNAVAILABLE)
  - ✅ 담당자 문의 유도 문구

- **Task 006-1: 에러 및 로딩 상태 UI 구현** ✅ - 완료
  - ✅ 관련 기능: `F012`
  - ✅ 관련 파일: `src/app/loading.tsx` (신규), `src/app/quote/[id]/loading.tsx` (신규), `src/app/admin/loading.tsx` (신규), `src/components/common/error-display.tsx` (신규)
  - ✅ 전역 로딩 UI: `src/app/loading.tsx` (Next.js 로딩 컨벤션)
  - ✅ 견적서 목록 페이지 로딩 스켈레톤: `src/app/admin/loading.tsx`
  - ✅ 견적서 상세 페이지 로딩 스켈레톤: `src/app/quote/[id]/loading.tsx`
  - ✅ 공통 에러 UI 컴포넌트: `src/components/common/error-display.tsx` (variant별 아이콘/색상)
  - ✅ shadcn/ui Skeleton 컴포넌트 직접 구현 (`src/components/ui/skeleton.tsx`)
  - ✅ 접근성 고려 (aria-busy, role="status" 속성)

### Phase 3: 핵심 기능 구현 (API 연동 및 비즈니스 로직) ✅

> 더미 데이터를 실제 Notion API 데이터로 교체하고, 인증 플로우 및 핵심 비즈니스 로직을 완성하는 단계

- **Task 007: 관리자 인증 플로우 완성** ✅ - 완료
  - ✅ 관련 기능: `F010`
  - ✅ 관련 파일: `src/app/login/page.tsx`, `src/app/api/auth/login/route.ts`, `src/app/api/auth/logout/route.ts`, `src/lib/auth.ts`
  - ✅ LoginForm에서 `POST /api/auth/login` API 호출 연동
  - ✅ 로그인 성공 시 `/admin`으로 리디렉션 (router.push)
  - ✅ 로그인 실패 시 에러 메시지 표시 (INVALID_CREDENTIALS)
  - ✅ 로그아웃 버튼에서 `POST /api/auth/logout` API 호출 연동
  - ✅ 비인증 상태로 `/admin` 접근 시 `/login` 리디렉션 검증
  - ✅ SESSION_SECRET 환경변수 32자 이상 검증 로직 추가
  - ✅ Playwright MCP를 활용한 인증 플로우 E2E 테스트

- **Task 008: Notion API 연동 및 견적서 데이터 페칭** ✅ - 완료
  - ✅ 관련 기능: `F001`
  - ✅ 관련 파일: `src/lib/notion.ts`, `src/app/api/quotes/[id]/route.ts`, `src/app/api/admin/quotes/route.ts`
  - ✅ `getQuoteById()` 함수 실제 Notion API 연동 검증 및 오류 처리 강화
  - ✅ `getAllQuotes()` 함수 페이지네이션 처리 (100건 이상 시 start_cursor 기반 반복 조회)
  - ✅ Notion 페이지 ID 형식 유효성 검사 추가
  - ✅ Notion API 호출 실패 시 적절한 에러 응답 (500 Internal Server Error)
  - ✅ 환경변수 미설정 시 서버 시작 경고 로그 추가
  - ✅ `GET /api/admin/quotes` 오류 처리 보강
  - ✅ Playwright MCP를 활용한 API 엔드포인트 통합 테스트

- **Task 009: 견적서 목록 페이지 데이터 연동** ✅ - 완료
  - ✅ 관련 기능: `F001`, `F004`, `F011`
  - ✅ 관련 파일: `src/app/admin/page.tsx`, `src/components/quote-table.tsx`
  - ✅ 더미 데이터를 `GET /api/admin/quotes` 실제 API 호출로 교체
  - ✅ 서버 컴포넌트에서 `getAllQuotes()` 직접 호출하여 초기 데이터 주입
  - ✅ 상태별 필터링 로직 구현 (클라이언트 사이드 필터링)
  - ✅ 공유 링크 복사 기능 (`navigator.clipboard.writeText()`) 연동
  - ✅ 복사 완료 토스트 알림 (sonner) 연동
  - ✅ 데이터 로딩 상태 및 오류 상태 처리
  - ✅ Playwright MCP를 활용한 목록 조회 및 필터링 E2E 테스트

- **Task 010: 견적서 상세 페이지 데이터 연동 및 유효성 검사** ✅ - 완료
  - ✅ 관련 기능: `F001`, `F002`, `F012`
  - ✅ 관련 파일: `src/app/quote/[id]/page.tsx`, `src/components/quote-document.tsx`
  - ✅ 서버 컴포넌트에서 `getQuoteById()` 호출하여 실제 Notion 데이터 렌더링
  - ✅ 링크 유효성 검사 결과에 따른 오류 페이지 분기 완성
  - ✅ Draft 상태 접근 차단 (403 UNAVAILABLE) UI 표시
  - ✅ 유효기간 만료 (410 EXPIRED) UI 표시
  - ✅ 존재하지 않는 ID (404 NOT_FOUND) 처리 - Next.js notFound() 활용
  - ✅ 견적서 데이터를 QuoteDocument 컴포넌트에 전달하여 렌더링
  - ✅ Playwright MCP를 활용한 견적서 조회 및 유효성 검사 E2E 테스트

- **Task 010-1: 핵심 기능 통합 테스트** ✅ - 완료
  - ✅ 관련 기능: `F001`, `F002`, `F004`, `F010`, `F011`, `F012`
  - ✅ Playwright MCP를 사용한 전체 사용자 플로우 테스트
  - ✅ 관리자 로그인 -> 목록 조회 -> 링크 복사 -> 견적서 상세 확인 시나리오
  - ✅ 비인증 상태 접근 제한 테스트
  - ✅ 만료/Draft/존재하지 않는 견적서 접근 시 오류 안내 테스트
  - ✅ API 응답 코드 및 데이터 정합성 검증
  - ✅ 에러 핸들링 및 엣지 케이스 테스트

### Phase 4: PDF 생성 및 최종 마무리 ✅

> PDF 다운로드 기능을 구현하고, 성능 최적화 및 배포 준비를 완료하는 단계

- **Task 011: PDF 다운로드 기능 구현** ✅ - 완료
  - ✅ 관련 기능: `F003`
  - ✅ 관련 파일: `src/app/quote/[id]/page.tsx`, 신규 `src/components/pdf-download-button.tsx`
  - ✅ `html2canvas` + `jsPDF` 라이브러리 설치 (`pnpm add html2canvas jspdf`, `pnpm add -D @types/html2canvas`)
  - ✅ PdfDownloadButton 클라이언트 컴포넌트 구현
  - ✅ html2canvas로 QuoteDocument DOM 영역 캡처
  - ✅ jsPDF로 Canvas를 PDF로 변환 후 파일 다운로드
  - ✅ PDF 파일명 규칙: `견적서_{프로젝트명}_{날짜}.pdf`
  - ✅ Noto Sans KR 폰트가 적용된 상태에서 한글 깨짐 방지 확인
  - ✅ 다운로드 중 로딩 상태 표시 (스피너 또는 프로그레스)
  - ✅ Playwright MCP를 활용한 PDF 다운로드 플로우 테스트

- **Task 012: 오류 처리 고도화 및 접근성 개선** ✅ - 완료
  - ✅ 관련 기능: `F012`
  - ✅ 관련 파일: `src/app/not-found.tsx` (신규), `src/app/error.tsx` (신규), 기존 페이지 파일들
  - ✅ Next.js 커스텀 404 페이지 (`not-found.tsx`) 구현
  - ✅ Next.js 커스텀 에러 바운더리 (`error.tsx`) 구현
  - ✅ Notion API 타임아웃 및 네트워크 오류 시 사용자 친화적 메시지 표시
  - ✅ 접근성(a11y) 점검: aria-label, 키보드 네비게이션, 색상 대비
  - ✅ SEO 메타데이터 보완 (Open Graph, 견적서 상세 페이지 동적 메타데이터)

- **Task 013: 성능 최적화 및 배포 준비** ✅ - 완료
  - ✅ 환경변수 검증 스크립트 작성 (필수 환경변수 누락 시 빌드 실패)
  - ✅ Notion API 응답 캐싱 전략 구현 (Next.js fetch 캐시 또는 ISR 활용)
  - ✅ 이미지/폰트 최적화 (Noto Sans KR 서브셋 폰트 적용)
  - ✅ Vercel 배포 설정 확인 및 배포 테스트
  - ✅ 프로덕션 환경 보안 점검 (환경변수 노출 방지, HTTPS, 쿠키 보안 옵션)
  - ✅ 최종 E2E 테스트 및 크로스 브라우저 검증

---

## 기능 ID - Task 매핑

| 기능 ID | 기능명 | 관련 Task |
|---------|--------|-----------|
| F001 | Notion DB 연동 | Task 008, Task 009, Task 010 |
| F002 | 견적서 웹 뷰 | Task 006, Task 010 |
| F003 | PDF 다운로드 | Task 011 |
| F004 | 공유 링크 생성 | Task 005, Task 009 |
| F010 | 관리자 인증 | Task 004, Task 007 |
| F011 | 견적서 목록 조회 | Task 005, Task 009 |
| F012 | 링크 유효성 검사 | Task 006, Task 010, Task 012 |

## 페이지 - Task 매핑

| 페이지 | UI 구현 | 기능 구현 |
|--------|---------|-----------|
| 로그인 페이지 (`/login`) | Task 004 | Task 007 |
| 견적서 목록 페이지 (`/admin`) | Task 005 | Task 009 |
| 견적서 상세 페이지 (`/quote/[id]`) | Task 006 | Task 010, Task 011 |
| 오류 페이지 | Task 006 | Task 010, Task 012 |
