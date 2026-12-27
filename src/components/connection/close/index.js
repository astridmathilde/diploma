'use client'

import Link from 'next/link'

import useConnection from '../use-connection'

export default function CloseConnection({category, slug, title, className}) {
  const {pathname, connections, navigate} = useConnection()
  const pair = `${category}/${slug}`
  const remaining = connections.slice(0, connections.indexOf(pair))
  const href = remaining.length
    ? `${pathname}?connection=${remaining.join(',')}`
    : pathname

  return (
    <Link
    href={href}
    className={className}
    aria-label={`Close: ${title}`}
    onClick={(event) => {
      event.preventDefault()
      const target = remaining.length
      ? `title-${remaining[remaining.length - 1].replace('/', '-')}`
      : `title-${pathname.slice(1).replace('/', '-')}`
      navigate(href, target, event)
    }}
    >
    Close
    </Link>
  )
}
