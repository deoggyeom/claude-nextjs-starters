import type { Metadata } from "next"

import { ThemeOptions } from "@/components/theme/theme-options"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "설정",
}

export default function SettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">설정</h1>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>화면 테마</CardTitle>
          <CardDescription>
            선택한 테마는 이 브라우저에 저장됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeOptions />
        </CardContent>
      </Card>
    </>
  )
}
