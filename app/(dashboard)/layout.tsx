import { AppSidebar } from "@/components/layout/app-sidebar"
import { DashboardSidebarProvider } from "@/components/layout/dashboard-sidebar-provider"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <TooltipProvider>
      <DashboardSidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0">
          <header className="flex h-14 items-center gap-2 border-b px-4">
            <SidebarTrigger aria-label="사이드바 열기/접기" />
            <Separator
              orientation="vertical"
              className="h-4 data-vertical:self-center"
            />
            <span className="text-sm font-medium">대시보드</span>
            <div className="ml-auto">
              <ThemeToggle />
            </div>
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
            {children}
          </div>
        </SidebarInset>
      </DashboardSidebarProvider>
    </TooltipProvider>
  )
}
