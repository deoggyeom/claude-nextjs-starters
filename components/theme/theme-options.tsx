"use client"

import { themeOptions, useTheme } from "@/components/theme/use-theme"
import { Button } from "@/components/ui/button"

export function ThemeOptions() {
  const { theme, setTheme } = useTheme()

  return (
    <div role="group" aria-label="테마 선택" className="flex flex-wrap gap-2">
      {themeOptions.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          variant={theme === value ? "default" : "outline"}
          size="lg"
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
        >
          <Icon data-icon="inline-start" />
          {label}
        </Button>
      ))}
    </div>
  )
}
