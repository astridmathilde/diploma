'use client'

import Link from 'next/link'
import {usePathname, useSearchParams} from 'next/navigation'

import {parseConnections} from '@/lib/connections'

export default function BackLink({categories = []}) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const connections = parseConnections(searchParams.get('connection'))

  if (connections.length) {
    const remaining = connections.slice(0, -1)
    const href = remaining.length
      ? `${pathname}?connection=${remaining.join(',')}`
      : pathname

    return (
      <Link href={href} className="back mono">
        <span role="img" aria-hidden="true">{"<"} </span>Back to previous
      </Link>
    )
  }

  const segments = pathname.split('/').filter(Boolean)
  const categorySlug = segments.length > 1 ? segments[0] : null
  const category = categorySlug
    ? categories.find((item) => item.slug === categorySlug)
    : null
  const href = categorySlug ? `/${categorySlug}` : '/'
  const label = category
    ? `Back to ${category.name.toLowerCase()}`
    : categorySlug
      ? 'Back to category'
      : 'Back to index'

  return (
    <Link href={href} className="back mono">
      <span role="img" aria-hidden="true">{"<"} </span>{label}
    </Link>
  )
}
