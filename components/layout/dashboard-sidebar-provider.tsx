"use client"

import { useState, type ReactNode } from "react"

import { SidebarProvider } from "@/components/ui/sidebar"

// SidebarProvider가 저장한 쿠키를 읽어 접힘 상태를 복원합니다.
// 쿠키 이름은 components/ui/sidebar.tsx의 SIDEBAR_COOKIE_NAME과 같아야 합니다.
function readOpen() {
  if (typeof document === "undefined") return true
  return !/(?:^|; )sidebar_state=false(?:;|$)/.test(document.cookie)
}

export function DashboardSidebarProvider({
  children,
}: {
  children: ReactNode
}) {
  const [open, setOpen] = useState(readOpen)

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      {children}
    </SidebarProvider>
  )
}
