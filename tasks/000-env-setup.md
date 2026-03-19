# Task 000: 환경변수 설정 (.env.local 생성 및 Notion API 키 설정)

## 명세서

프로젝트 실행에 필요한 환경변수를 설정한다. Notion API 연동, 관리자 인증, 세션 암호화에 필요한 모든 환경변수를 `.env.local`에 구성하고, 팀 공유용 `.env.local.example` 템플릿을 생성한다.

## 관련 기능

- `F001` - Notion DB 연동
- `F010` - 관리자 인증

## 관련 파일

- `.env.local` - 실제 환경변수 값 (gitignore 대상, 직접 생성)
- `.env.local.example` - 팀 공유용 템플릿 (실제 값 제외)
- `.gitignore` - `.env.local` 제외 확인
- `src/lib/notion.ts` - `NOTION_API_KEY`, `NOTION_DATABASE_ID` 사용
- `src/lib/auth.ts` - `ADMIN_ID`, `ADMIN_PASSWORD`, `SESSION_SECRET` 사용

## 수락 기준

- [x] `.env.local` 파일이 프로젝트 루트에 존재한다
- [x] 환경변수가 모두 설정되어 있다
- [x] `SESSION_SECRET`이 32자 이상이다
- [x] `.env.local.example` 파일이 생성되어 실제 값 없이 키 이름만 포함한다
- [x] `.gitignore`에 `.env.local`이 포함되어 있다 (`.env*` 패턴으로 커버)
- [x] `pnpm dev` 실행 시 환경변수 관련 오류가 없다

## 구현 단계

### 1단계: .env.local 파일 생성

- [x] 프로젝트 루트에 `.env.local` 파일 생성
- [x] 아래 환경변수 입력:

```bash
# Notion API
NOTION_API_KEY=ntn_...
NOTION_DATABASE_ID=32688e62af668007930cef0f9af66805

# 관리자 인증 (단일 계정)
ADMIN_ID=admin
ADMIN_PASSWORD=admin

# 세션 암호화 키 (32자 이상 필수)
SESSION_SECRET=Kf9vX2p...

# 서비스 URL (로컬)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 2단계: Notion API 키 발급

- [x] Notion 통합(Integration) 생성 및 `NOTION_API_KEY` 입력
- [x] Invoices DB에 통합 연결 및 `NOTION_DATABASE_ID` 입력
- [x] Items DB에도 통합 연결 (Items 페이지 조회를 위해 필수)

### 3단계: .env.local.example 파일 생성

- [x] `.env.local.example` 파일 생성 (실제 값 없이 키 이름과 설명만 포함)

### 4단계: .gitignore 확인

- [x] `.gitignore`의 `.env*` 패턴으로 `.env.local` 포함 확인

### 5단계: 동작 확인

- [x] `pnpm dev` 실행 후 환경변수 관련 오류 없이 서버 시작 확인

## 변경 사항 요약

- `.env.local` 생성: `NOTION_API_KEY`, `NOTION_DATABASE_ID`, `ADMIN_ID`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_BASE_URL` 설정 완료
- `.env.local.example` 생성: 실제 값 제외한 키 이름 템플릿
- Notion DB 스키마 변경 반영:
  - 견적서 DB 이름: `Invoices` (기존 Quotes에서 변경)
  - 항목 DB 이름: `Items` (별도 DB로 분리, Relation 연결)
  - `NOTION_ITEMS_DATABASE_ID` 불필요 — Invoice의 `항목` relation에서 Item 페이지 ID를 직접 추출하여 조회
- `src/types/quote.ts` 변경:
  - `QuoteStatus`: `"대기" | "승인" | "거절"` (기존 Draft/Sent/Accepted/Rejected에서 변경)
  - `Quote`: `quote_number`, `issued_at` 추가 / `memo` 제거
  - `QuoteErrorCode`: `UNAVAILABLE` 제거 (Draft 상태 없으므로)
- `src/lib/notion.ts` 변경:
  - 필드명 전체 한국어 속성명으로 교체 (`견적서 번호`, `클라이언트명`, `상태`, `총 금액`, `유효기간`)
  - `issued_at`은 `page.created_time` 자동 사용
  - `getLineItemsByIds(ids)` 신규 추가 — Items DB 직접 쿼리 대신 페이지 ID 배열로 병렬 조회
