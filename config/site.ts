import { LayoutDashboard, Settings, type LucideIcon } from "lucide-react"

export type NavItem = {
  title: string
  href: string
}

export type DashboardNavItem = NavItem & {
  icon: LucideIcon
}

// 사이트 이름, 설명, 메뉴는 이 파일에서 관리합니다.
export const siteConfig = {
  name: "Next Starter",
  description:
    "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 바로 시작하는 웹 스타터킷",
  mainNav: [
    { title: "홈", href: "/" },
    { title: "기능", href: "/#features" },
    { title: "대시보드", href: "/dashboard" },
  ] satisfies NavItem[],
  dashboardNav: [
    { title: "개요", href: "/dashboard", icon: LayoutDashboard },
    { title: "설정", href: "/dashboard/settings", icon: Settings },
  ] satisfies DashboardNavItem[],
}
