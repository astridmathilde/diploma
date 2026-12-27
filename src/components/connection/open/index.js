'use client'

import Link from 'next/link'

import useConnection from '../use-connection'

export default function OpenConnection({category, slug, depth = 0, children}) {
  const {pathname, connections, navigate} = useConnection()
  const pair = `${category}/${slug}`

  return (
    <Link
    href={`/${pair}`}
    onClick={(event) => {
      event.preventDefault()
      const open = connections.indexOf(pair)
      const next = open !== -1
      ? connections.slice(0, open + 1)
      : [...connections.slice(0, depth), pair]
      if (next.length === connections.length && next.every((p, i) => p === connections[i])) return
      navigate(`${pathname}?connection=${next.join(',')}`, `title-${category}-${slug}`, event)
    }}
    >
    {children}
    </Link>
  )
}
