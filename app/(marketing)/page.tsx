import Link from "next/link"
import {
  ArrowRight,
  FileCode,
  LayoutDashboard,
  Moon,
  Palette,
  Puzzle,
  Smartphone,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: FileCode,
    title: "App Router + TypeScript",
    description: "Server Component를 기본으로 하는 타입 안전한 구조입니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS 4",
    description: "CSS 변수 기반 색상 토큰으로 테마를 한곳에서 바꿉니다.",
  },
  {
    icon: Puzzle,
    title: "shadcn/ui",
    description: "필요한 컴포넌트를 복사해 와서 자유롭게 수정합니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "라이트, 다크, 시스템 설정을 깜빡임 없이 지원합니다.",
  },
  {
    icon: LayoutDashboard,
    title: "대시보드 레이아웃",
    description: "접을 수 있는 사이드바와 예시 화면이 준비되어 있습니다.",
  },
  {
    icon: Smartphone,
    title: "반응형",
    description: "모바일 메뉴를 포함해 화면 크기에 맞게 배치됩니다.",
  },
]

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4">
      <section className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
        <Badge variant="secondary">Next.js 스타터킷</Badge>
        <h1 className="max-w-2xl text-4xl leading-tight font-bold tracking-tight text-balance break-keep sm:text-5xl">
          설정은 건너뛰고 바로 만들기 시작하세요
        </h1>
        <p className="max-w-xl text-lg text-balance break-keep text-muted-foreground">
          레이아웃, 테마, UI 컴포넌트가 준비된 스타터킷입니다. 화면만 채우면
          됩니다.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            대시보드 보기
            <ArrowRight data-icon="inline-end" />
          </Link>
          <a
            href="#features"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            기능 살펴보기
          </a>
        </div>
      </section>

      <section
        id="features"
        aria-labelledby="features-title"
        className="scroll-mt-20 pb-20"
      >
        <h2 id="features-title" className="mb-6 text-2xl font-semibold">
          기능
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Card className="h-full">
                <CardHeader>
                  <Icon className="mb-2 size-5" aria-hidden />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="break-keep">
                    {description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
