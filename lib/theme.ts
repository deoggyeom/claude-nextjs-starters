export const THEMES = ["light", "dark", "system"] as const

export type Theme = (typeof THEMES)[number]

const STORAGE_KEY = "theme"
const CHANGE_EVENT = "themechange"
const DARK_QUERY = "(prefers-color-scheme: dark)"

// 첫 페인트 전에 실행되는 스크립트. 아래 applyTheme과 같은 규칙을 유지해야 합니다.
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}var d=t==="dark"||(t!=="light"&&window.matchMedia("${DARK_QUERY}").matches);document.documentElement.classList.toggle("dark",d)})()`

// localStorage를 쓸 수 없는 환경에서 선택을 잠시 기억합니다.
let fallbackTheme: Theme = "system"

function isTheme(value: unknown): value is Theme {
  return THEMES.includes(value as Theme)
}

export function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isTheme(stored) ? stored : "system"
  } catch {
    return fallbackTheme
  }
}

function applyTheme(theme: Theme) {
  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia(DARK_QUERY).matches)
  document.documentElement.classList.toggle("dark", isDark)
}

export function setTheme(theme: Theme) {
  fallbackTheme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // 저장에 실패해도 현재 화면에는 적용합니다.
  }
  applyTheme(theme)
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

// 같은 탭의 변경, 다른 탭의 변경, OS 설정 변경을 구독합니다.
export function subscribeTheme(onChange: () => void) {
  const sync = () => {
    applyTheme(readTheme())
    onChange()
  }
  const media = window.matchMedia(DARK_QUERY)

  media.addEventListener("change", sync)
  window.addEventListener("storage", sync)
  window.addEventListener(CHANGE_EVENT, sync)
  applyTheme(readTheme())

  return () => {
    media.removeEventListener("change", sync)
    window.removeEventListener("storage", sync)
    window.removeEventListener(CHANGE_EVENT, sync)
  }
}
