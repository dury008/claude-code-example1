# Claude Code 개발 지침

**Notion 견적서 뷰어**는 Notion에서 관리하는 견적서를 클라이언트에게 웹 링크로 공유하고 PDF로 다운받을 수 있게 하는 서비스입니다.

## Project Context

- PRD 문서: @docs/PRD.md
- 개발 로드맵: @docs/ROADMAP.md

## 핵심 기술 스택

- **Next.js 16** (App Router) + **TypeScript 5** + **React 19**
- **TailwindCSS v4** + **shadcn/ui** + **Lucide React**
- **@notionhq/client** v5 - Notion API (서버 사이드 전용)
- **iron-session** - 세션 관리
- **html2canvas** + **jsPDF** - 클라이언트 사이드 PDF 생성

## 프로젝트 구조

```
src/
  app/
    page.tsx                      # / → /admin 리디렉션
    layout.tsx                    # 루트 레이아웃
    login/page.tsx                # 관리자 로그인
    admin/page.tsx                # 견적서 목록 (관리자 전용)
    quote/[id]/page.tsx           # 견적서 상세 (공개)
    api/
      quotes/[id]/route.ts        # GET - 견적서 조회 (공개)
      auth/login/route.ts         # POST - 로그인
      auth/logout/route.ts        # POST - 로그아웃
      admin/quotes/route.ts       # GET - 전체 목록 (관리자)
  lib/
    notion.ts                     # Notion API 클라이언트
    auth.ts                       # iron-session 인증 유틸리티
    utils.ts                      # cn(), formatDate(), formatCurrency()
  types/
    quote.ts                      # Quote, LineItem, QuoteStatus 타입
    index.ts                      # 타입 re-export
  components/
    ui/                           # shadcn/ui 컴포넌트
    layout/                       # MainLayout, Header, Footer
    common/                       # PageHeader, SectionContainer, ThemeToggle
  hooks/
    use-debounce.ts
    use-local-storage.ts
    use-media-query.ts
```

## 개발 규칙

### Notion API (@notionhq/client v5)

- `notion.pages.retrieve({ page_id })` - 단일 페이지 조회
- `notion.request({ path, method, body })` - 직접 REST API 호출 (databases/query 등)
- v5에서 `notion.databases.query()`가 제거됨 - `notion.request()`로 대체
- 모든 Notion API 호출은 서버 사이드에서만 실행 (API 키 노출 방지)

### 인증 규칙

- 관리자 페이지(`/admin`, `/api/admin/*`)는 반드시 세션 검증 후 접근
- 비인증 접근 시 `/login`으로 리디렉션
- 공개 API(`/api/quotes/[id]`)는 인증 불필요

### 견적서 유효성 검사 (F012)

- `status === "Draft"` → 403 UNAVAILABLE
- `valid_until` 날짜 초과 → 410 EXPIRED
- 존재하지 않는 ID → 404 NOT_FOUND

### PDF 생성 (F003)

- html2canvas로 견적서 DOM 영역 캡처
- jsPDF로 PDF 변환 후 파일 다운로드
- 한글 깨짐 방지를 위해 Noto Sans KR 폰트 적용 필수

### 코드 컨벤션

- 모든 컴포넌트는 TypeScript로 작성
- Server Component 기본, 인터랙션 필요 시 "use client" 추가
- 통화 포맷: `formatCurrency(amount)` → 원화(KRW) 자동 포맷
- 날짜 포맷: `formatDate(date)` → 한국어 날짜 형식
- 클래스 병합: `cn()` 함수 사용

### 환경변수

```bash
NOTION_API_KEY           # 서버 전용 - 절대 클라이언트 노출 금지
NOTION_DATABASE_ID       # 서버 전용
ADMIN_ID                 # 서버 전용
ADMIN_PASSWORD           # 서버 전용
SESSION_SECRET           # 서버 전용 (32자 이상)
NEXT_PUBLIC_BASE_URL     # 클라이언트 접근 가능 (공유 링크 생성용)
```
