"use client"

import { Suspense, type ComponentProps } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

type NavLinkProps = ComponentProps<typeof Link> & { href: string }

function ActiveLink(props: NavLinkProps) {
  const pathname = usePathname()
  return (
    <Link
      {...props}
      aria-current={pathname === props.href ? "page" : undefined}
    />
  )
}

// 현재 경로에 aria-current를 표시하는 링크.
// 동적 경로에서 usePathname이 지연될 수 있어 Suspense로 감쌉니다.
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <ActiveLink {...props} />
    </Suspense>
  )
}
