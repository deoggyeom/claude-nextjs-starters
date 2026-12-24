"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Rocket } from "lucide-react"

import { InlineScript } from "@/components/inline-script"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { siteConfig } from "@/config/site"

// 저장된 상태가 접힘이면 첫 페인트 전에 서버 HTML의 속성을 바꿉니다.
// 값은 아래 <Sidebar collapsible="icon">의 접힘 속성과 같아야 합니다.
const collapsedScript = `(function(){if(/(?:^|; )sidebar_state=false(?:;|$)/.test(document.cookie)){var e=document.querySelector('[data-slot="sidebar"]');if(e){e.setAttribute("data-state","collapsed");e.setAttribute("data-collapsible","icon")}}})()`

function DashboardMenu({ pathname }: { pathname?: string }) {
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarMenu>
      {siteConfig.dashboardNav.map(({ title, href, icon: Icon }) => (
        <SidebarMenuItem key={href}>
          <SidebarMenuButton
            isActive={pathname === href}
            tooltip={title}
            render={
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpenMobile(false)}
              />
            }
          >
            <Icon />
            <span>{title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}

function ActiveDashboardMenu() {
  return <DashboardMenu pathname={usePathname()} />
}

export function AppSidebar() {
  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link href="/" />} tooltip="홈으로">
                <Rocket />
                <span className="font-semibold">{siteConfig.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>메뉴</SidebarGroupLabel>
            <SidebarGroupContent>
              <Suspense fallback={<DashboardMenu />}>
                <ActiveDashboardMenu />
              </Suspense>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail aria-label="사이드바 열기/접기" title="사이드바 열기/접기" />
      </Sidebar>
      <InlineScript html={collapsedScript} />
    </>
  )
}
