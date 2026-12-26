import Link from 'next/link'

import {formatDate} from '@/lib/date'
import styles from './style.module.scss'

export default function CategoryPosts({category, posts, activeSlug, secondary = false, showClose = false}) {
  return (
    <section className={`${styles.posts} ${secondary ? styles.hiddenOnMobile : ''}`}>
      <h2>{category.name}</h2>
      <ul>
        {posts.map((post) => (
          <li key={post._id}>
            <Link
              href={`/${category.slug}/${post.slug}`}
              aria-current={post.slug === activeSlug ? 'page' : undefined}
              className={post.slug === activeSlug ? styles.active : undefined}
            >
              {post.title}
            </Link>
            {post.publishedAt ? (
              <>
                {' '}
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </>
            ) : null}
          </li>
        ))}
      </ul>
      {showClose ? (
        <footer className="mono">
          <p>
            <Link className={styles.close} href="/">Close</Link>
          </p>
        </footer>
      ) : null}
    </section>
  )
}
