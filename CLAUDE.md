# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 프로젝트

Next.js 16(App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui로 만든 웹 스타터킷입니다. UI 문구, 주석, 문서는 한국어로 씁니다.

## 명령

```bash
npm run dev         # 개발 서버 (http://localhost:3000)
npm run build       # 프로덕션 빌드
npm run start       # 빌드 결과 실행
npm run lint        # ESLint
npm run typecheck   # next typegen 후 tsc --noEmit
npx shadcn add <이름>   # UI 컴포넌트 추가
```

테스트 도구와 테스트 스크립트는 없습니다. 화면 동작은 `.mcp.json`의 Playwright MCP로 확인합니다. Node.js 20.19 이상을 권장합니다.

`LayoutProps<"/">` 같은 전역 타입은 `next typegen`이 생성하므로, 타입 검사는 `tsc`를 직접 실행하지 말고 `npm run typecheck`를 사용합니다.

## 구조

- `app/(marketing)/`은 헤더와 푸터가 있는 공개 페이지, `app/(dashboard)/`는 사이드바가 있는 페이지입니다. 루트 `app/layout.tsx`는 폰트, 메타데이터, 테마 스크립트만 담당합니다.
- 사이트 이름과 메뉴는 `config/site.ts`가 원본입니다. 페이지를 추가해도 `mainNav` / `dashboardNav`에 넣지 않으면 메뉴에 보이지 않습니다.
- 색상 토큰은 `app/globals.css`의 `:root`와 `.dark`에 있습니다. Tailwind 설정 파일과 PostCSS 설정은 없고, `next.config.ts`의 Turbopack 규칙(`@tailwindcss/turbopack`)이 CSS를 처리합니다.

## 렌더링 제약

`cacheComponents`와 `partialPrefetching`이 켜져 있고, 현재 모든 페이지가 정적으로 생성됩니다.

- 요청 시점 데이터(`cookies()`, `headers()`)나 `new Date()`를 쓰는 부분은 `<Suspense>` 또는 `use cache`가 필요합니다.
- `usePathname`을 쓰는 컴포넌트는 `<Suspense>`로 감쌉니다(`components/layout/nav-link.tsx`, `app-sidebar.tsx` 참고).
- `app/error.tsx`는 `reset`이 아니라 `retry` prop을 사용합니다.

## 브라우저에만 있는 상태

테마(`localStorage`)와 사이드바 접힘(`sidebar_state` 쿠키)은 서버에서 읽지 않습니다. 둘 다 같은 방식을 씁니다.

1. `components/inline-script.tsx`의 `InlineScript`가 첫 페인트 전에 DOM을 고칩니다.
2. React 쪽은 같은 저장값을 읽어 DOM과 일치시킵니다.

따라서 저장 키나 적용 규칙을 바꾸면 스크립트와 React 코드를 함께 고쳐야 합니다.

- **테마:** `lib/theme.ts`의 `themeScript`와 `applyTheme`이 같은 규칙이어야 합니다. 컴포넌트는 `components/theme/use-theme.ts`의 `useTheme`을 사용합니다. 별도의 Context Provider는 없습니다.
- **사이드바:** 쿠키는 `components/ui/sidebar.tsx`가 쓰고, `dashboard-sidebar-provider.tsx`가 읽습니다. `app-sidebar.tsx`의 `collapsedScript`는 `<Sidebar collapsible="icon">`의 접힘 속성을 그대로 설정하므로 `collapsible` 값을 바꾸면 함께 바꿉니다.

## UI 컴포넌트

- shadcn의 `base-nova` 스타일이며 Radix가 아닌 **Base UI** 기반입니다. `asChild` 대신 `render` prop을 사용합니다.
- `cn`은 npm 패키지 `cn`에서 옵니다. `components/ui/`는 `"cn"`을 직접 가져오고, `lib/utils.ts`는 이를 다시 내보냅니다.
