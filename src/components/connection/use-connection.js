'use client'

import {usePathname, useRouter, useSearchParams} from 'next/navigation'
import {useEffect, useRef, useTransition} from 'react'

import {parseConnections} from '@/lib/connections'

export default function useConnection() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const focusTarget = useRef(null)
  const scrollTarget = useRef(null)

  useEffect(() => {
    if (isPending || !scrollTarget.current) return
    const target = document.getElementById(scrollTarget.current)
    scrollTarget.current = null
    if (!target) return
    if (focusTarget.current) {
      focusTarget.current = null
      target.focus({preventScroll: true})
    }
    target.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'nearest'})
  }, [isPending])

  const connections = parseConnections(searchParams.get('connection'))

  const navigate = (href, target, event) => {
    scrollTarget.current = target
    if (event.detail === 0) {
      focusTarget.current = target
    }
    startTransition(() => {
      router.push(href, {scroll: false})
    })
  }

  return {pathname, connections, navigate}
}
