"use client"

import { useSyncExternalStore } from "react"
import { Monitor, Moon, Sun } from "lucide-react"

import { readTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme"

export const themeOptions = [
  { value: "light", label: "라이트", icon: Sun },
  { value: "dark", label: "다크", icon: Moon },
  { value: "system", label: "시스템", icon: Monitor },
] as const

const getServerTheme = (): Theme => "system"

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, getServerTheme)
  return { theme, setTheme }
}
