import { Outlet, useLocation } from '@remix-run/react';
import { MDXProvider } from '@mdx-js/react';
import { Post, postMarkdown } from '~/layouts/post';
import { baseMeta } from '~/utils/meta';
import { getLifePost, slugFromPathname } from './posts';

export function meta({ location }) {
  const post = getLifePost(slugFromPathname(location.pathname));

  if (!post) {
    return baseMeta({ title: 'Life' });
  }

  const { title, abstract } = post.frontmatter;
  return baseMeta({ title, description: abstract });
}

export default function LifePost() {
  const { pathname } = useLocation();
  const post = getLifePost(slugFromPathname(pathname));

  if (!post) return <Outlet />;

  return (
    <MDXProvider components={postMarkdown}>
      <Post {...post.frontmatter} timecode={post.timecode}>
        <Outlet />
      </Post>
    </MDXProvider>
  );
}
