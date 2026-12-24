# claude-nextjs-starters

Next.js App Router, TypeScript, Tailwind CSS 4, shadcn/ui, lucide-react로 구성한 웹 스타터킷입니다.

## 시작하기

Node.js 20.19 이상을 권장합니다(ESLint와 shadcn CLI의 요구 버전).

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다.

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` / `npm run start` | 프로덕션 빌드와 실행 |
| `npm run lint` | ESLint |
| `npm run typecheck` | 라우트 타입 생성 후 타입 검사 |

## 화면

| 경로 | 내용 |
| --- | --- |
| `/` | 랜딩 (헤더, 히어로, 기능 소개, 푸터) |
| `/dashboard` | 지표 카드와 테이블 (예시 데이터) |
| `/dashboard/settings` | 테마 설정 |

## 폴더 구조

```
app/
  (marketing)/     헤더와 푸터가 있는 공개 페이지
  (dashboard)/     사이드바가 있는 페이지
  layout.tsx       루트 레이아웃 (폰트, 메타데이터, 테마 스크립트)
  not-found.tsx    404
  error.tsx        오류 화면
components/
  layout/          헤더, 푸터, 사이드바, 메뉴
  theme/           테마 스크립트와 전환 UI
  ui/              shadcn/ui 컴포넌트
config/site.ts     사이트 이름, 설명, 메뉴
lib/               cn, 테마 로직
```

## 자주 하는 작업

### 이름과 메뉴 바꾸기

`config/site.ts`를 수정합니다. `mainNav`는 상단 메뉴, `dashboardNav`는 사이드바 메뉴입니다.

### 페이지 추가

- 공개 페이지: `app/(marketing)/about/page.tsx` → `/about`
- 대시보드 페이지: `app/(dashboard)/dashboard/users/page.tsx` → `/dashboard/users`

괄호 폴더는 URL에 포함되지 않습니다. 메뉴에 보이게 하려면 `config/site.ts`에도 추가합니다.

### 컴포넌트 추가

```bash
npx shadcn add dialog
```

이 프로젝트의 shadcn은 Base UI 기반이라 `asChild` 대신 `render` prop을 사용합니다.

### 색상 바꾸기

`app/globals.css`의 `:root`(라이트)와 `.dark`(다크) 변수를 수정합니다.

## 알아둘 점

- `cacheComponents`가 켜져 있습니다. 요청 시점 데이터(`cookies()`, `headers()` 등)나 `new Date()`를 쓰는 부분은 `<Suspense>` 또는 `use cache` 처리가 필요합니다.
- 사이드바의 접힘 상태는 쿠키에 저장되고, 첫 화면이 그려지기 전에 브라우저에서 복원됩니다. 서버에서 쿠키를 읽지 않아 모든 페이지가 정적으로 생성됩니다.
- Next.js 문서는 `node_modules/next/dist/docs/`에 있습니다.
