import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/format.js';
import { estimateReadingTime } from '../../data/blog.js';

export default function PostCard({ post }) {
  return (
    <article className="post reveal">
      <Link to={`/blog/${post.slug}`} className="thumb" aria-label={post.title}>
        <img src={post.image} alt={post.title} loading="lazy" width="400" height="250" />
      </Link>
      <div className="bd">
        <div className="cat">{post.category}</div>
        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="meta">
          {formatDate(post.date)} · {estimateReadingTime(post.bodyHtml)} min read
        </div>
      </div>
    </article>
  );
}
