# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# ESLint 검사
npm run lint

# TypeScript 타입 체크
npm run type-check
```

## 아키텍처

레이어드 아키텍처를 따른다:

```
app/api/**/route.ts  (Controller)
    ↓
services/*.service.ts  (Service - 비즈니스 로직)
    ↓
repositories/*.repository.ts  (Repository - 데이터 접근)
```

**API 응답 형식** (`lib/api-response.ts` 사용 필수):
- 성공: `{ success: true, data: {...}, message?: string }`
- 에러: `{ success: false, error: { code: string, message: string } }`
- 페이지네이션: `data.items`, `data.total`, `data.page`, `data.totalPages`

**라우팅**:
- `app/(dashboard)/` — 사이드바+헤더 레이아웃이 적용되는 보호 라우트 그룹
- `middleware.ts` — 쿠키 `auth-token` 기반 라우트 보호 및 리다이렉트

## 주요 패턴

**shadcn/ui 컴포넌트 추가**: `components/ui/`에 위치, `components.json` 설정 참조 (new-york 스타일, zinc 기본 색상)

**상수**: `lib/constants.ts`에 라우트(ROUTES), 에러 코드, HTTP 상태 코드, 페이지네이션 기본값 정의

**유틸리티**: `lib/utils.ts`에 `cn()`, `formatDate()`, `generateId()`, `isValidEmail()` 등 포함

**타입**: `types/api.ts` (API 응답), `types/user.ts` (도메인 모델) — 새 도메인 추가 시 동일한 위치에 타입 파일 생성

## 기술 스택

- **Next.js 15** (App Router, `typedRoutes` 활성화)
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **shadcn/ui** (Radix UI 기반)
- **next-themes** (다크모드)

## Repository 현황

현재 `repositories/user.repository.ts`는 인메모리 Mock 저장소(싱글톤 패턴)를 사용한다. 실제 DB 연결 시 Repository 레이어만 교체하면 된다.
