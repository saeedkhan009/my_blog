import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <article className="card p-6 hover:border-indigo-800 transition-colors group">
      <div className="flex items-center gap-2 mb-3">
        {post.category && (
          <span className="text-xs bg-indigo-900/50 text-indigo-300 px-2 py-0.5 rounded-full">
            {post.category.name}
          </span>
        )}
        {post.tags?.map(tag => (
          <span key={tag.id} className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full">
            #{tag.name}
          </span>
        ))}
      </div>

      <Link to={`/posts/${post.slug}`}>
        <h2 className="text-xl font-bold text-gray-100 group-hover:text-indigo-400 transition-colors mb-2">
          {post.title}
        </h2>
      </Link>

      <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
        {post.excerpt || post.content?.substring(0, 120) + '...'}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-indigo-700 flex items-center justify-center text-xs font-bold text-white">
            {post.author?.username?.[0]?.toUpperCase()}
          </div>
          <span>{post.author?.username}</span>
          <span>·</span>
          <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>❤️ {post.likes_count}</span>
          <span>💬 {post.comments_count}</span>
        </div>
      </div>
    </article>
  );
}
