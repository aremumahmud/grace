import BlogPost from '../../src/pages/BlogPost.jsx';
import { posts } from '../../src/data/blog.js';

export default function BlogPostPage({ slug }) {
  return <BlogPost slug={slug} />;
}

export function getStaticPaths() {
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
