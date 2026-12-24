"use client"

// 서버 HTML에서만 실행되고, 클라이언트 렌더에서는 text/plain으로 두어 React 경고를 막습니다.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
