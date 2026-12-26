'use client'

import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {useEffect, useRef, useState} from 'react'

let pathStack = []

export default function BackLink({categories = []}) {
  const pathname = usePathname()
  const router = useRouter()
  const [previousPath, setPreviousPath] = useState(null)
  const lastPath = useRef(null)

  useEffect(() => {
    if (lastPath.current === pathname) return

    if (lastPath.current === null) {
      if (pathStack[pathStack.length - 1] !== pathname) {
        pathStack.push(pathname)
      }
    } else if (
      pathStack.length >= 2 &&
      pathStack[pathStack.length - 2] === pathname
    ) {
      pathStack.pop()
    } else {
      pathStack.push(pathname)
    }

    lastPath.current = pathname
    setPreviousPath(
      pathStack.length >= 2 ? pathStack[pathStack.length - 2] : null
    )
  }, [pathname])

  const previousIsPost =
    previousPath && previousPath.split('/').filter(Boolean).length > 1

  if (previousIsPost) {
    return (
      <Link
        href={previousPath}
        className="back mono"
        onClick={(event) => {
          event.preventDefault()
          router.back()
        }}
      >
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
