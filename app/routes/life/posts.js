import { formatTimecode, readingTime } from '~/utils/timecode';

// Every `app/routes/life.<slug>.mdx` file is a post on the /life page.
// Its frontmatter sets the title, abstract, date, an optional banner image
// (put it in /public/static/life/ with a matching `-placeholder.jpg`) and an
// optional `featured: true` to pin it as the big post on the list page.
//
// Posts are read at build time, so the life pages need no server loader and
// work the same on Cloudflare and on a static Netlify deploy.
const frontmatters = import.meta.glob('../life.*.mdx', {
  eager: true,
  import: 'frontmatter',
});

const sources = import.meta.glob('../life.*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const posts = Object.entries(frontmatters)
  .map(([file, frontmatter]) => ({
    slug: file.replace('../life.', '').replace(/\.mdx$/, ''),
    frontmatter,
    timecode: formatTimecode(readingTime(sources[file] || '')),
  }))
  .sort((a, b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date)));

export function getLifePosts() {
  const featured = posts.find(post => post.frontmatter.featured) || posts[0];

  return {
    featured,
    posts: posts.filter(post => post.slug !== featured?.slug),
  };
}

export function getLifePost(slug) {
  return posts.find(post => post.slug === slug);
}

export function slugFromPathname(pathname = '') {
  return pathname.replace(/\/$/, '').split('/').at(-1);
}
