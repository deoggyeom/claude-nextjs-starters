"use client"

import { InlineScript } from "@/components/inline-script"
import { themeScript } from "@/lib/theme"

export function ThemeScript() {
  return <InlineScript html={themeScript} />
}
