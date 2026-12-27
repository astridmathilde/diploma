import {cache} from 'react'
import {sanityFetch} from '../client'
import {POST_QUERY, POSTS_QUERY, SITE_SETTINGS_QUERY} from './queries'

/* SITE SETTINGS */
export const getSiteSettings = cache(async () => {
  const result = await sanityFetch({
    query: SITE_SETTINGS_QUERY,
    revalidate: 60,
    tags: ['siteSettings']
  });
  return result;
})

/* POSTS */
export const getPost = cache(async (category, slug) => {
    const result = await sanityFetch({
    query: POST_QUERY,
    params: {slug, category},
    revalidate: 60
  });
  return result;
})


export const getPosts = cache(async () => {
  const result = await sanityFetch({
    query: POSTS_QUERY,
    revalidate: false,
    tags: ['post']
  });
  return result;
})

export const getCategoryPosts = cache(async (category) => {
  const posts = await getPosts()
  const categoryPosts = posts.filter((post) => post.category.slug === category)
  if (!categoryPosts.length) return null
  return {
    slug: category,
    name: categoryPosts[0].category.name,
    posts: categoryPosts,
  }
})

export const getCategories = cache(async () => {
  const posts = await getPosts()
  const bySlug = new Map()
  for (const post of posts) {
    const {slug, name} = post.category
    if (!bySlug.has(slug)) {
      bySlug.set(slug, {slug, name, posts: []})
    }
    bySlug.get(slug).posts.push(post)
  }
  const lastUpdated = (category) =>
    Math.max(...category.posts.map((post) => new Date(post.publishedAt ?? 0).getTime()))
  return [...bySlug.values()].sort((a, b) => lastUpdated(b) - lastUpdated(a))
})