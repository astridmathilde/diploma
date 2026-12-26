import {notFound} from 'next/navigation'

import CategoryPosts from '@/components/posts'
import {getCategoryPosts} from '@/sanity/lib/data'

export async function generateMetadata({params}) {
  const {category: slug} = await params
  const category = await getCategoryPosts(slug)
  return {title: category?.name ?? 'Page not found'}
}

export default async function CategoryPage({params}) {
  const {category: slug} = await params
  const category = await getCategoryPosts(slug)

  if (!category) {
    notFound()
  }

  return (
    <main>
      <CategoryPosts category={category} posts={category.posts} showClose />
    </main>
  )
}
