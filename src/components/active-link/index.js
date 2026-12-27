'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function ActiveLink({href, children}) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={isActive ? 'active' : undefined}
    >
      {children}
    </Link>
  )
}
