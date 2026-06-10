import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function PostDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
      const res = await api.get(`/posts/${slug}/`);
      setPost(res.data);
    } catch {
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) return toast.error('Login to like posts');
    const res = await api.post(`/posts/${slug}/like/`);
    setPost(prev => ({ ...prev, likes_count: res.data.likes_count, is_liked: res.data.liked }));
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Login to comment');
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.post(`/posts/${slug}/comments/`, { content: comment });
      setPost(prev => ({ ...prev, comments: [res.data, ...prev.comments] }));
      setComment('');
      toast.success('Comment added!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this post?')) return;
    await api.delete(`/posts/${slug}/`);
    toast.success('Post deleted');
    navigate('/');
  };

  if (loading) return (
    <div className="max-w-3xl mx-auto animate-pulse space-y-4">
      <div className="h-10 bg-gray-800 rounded w-3/4"></div>
      <div className="h-4 bg-gray-800 rounded w-1/2"></div>
      <div className="h-64 bg-gray-800 rounded"></div>
    </div>
  );

  if (!post) return null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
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

        <h1 className="text-4xl font-black text-white mb-4">{post.title}</h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <div className="w-8 h-8 rounded-full bg-indigo-700 flex items-center justify-center text-xs font-bold text-white">
              {post.author?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <span className="text-gray-200">{post.author?.username}</span>
              <span className="mx-2">·</span>
              <span>{new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>

          {user?.username === post.author?.username && (
            <div className="flex gap-2">
              <Link to={`/edit/${post.slug}`} className="btn-secondary text-sm py-1 px-3">Edit</Link>
              <button onClick={handleDelete} className="bg-red-900/50 hover:bg-red-900 text-red-300 text-sm py-1 px-3 rounded-lg transition-colors">Delete</button>
            </div>
          )}
        </div>
      </div>

      {/* Cover image */}
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} className="w-full h-64 object-cover rounded-xl mb-8" />
      )}

      {/* Content */}
      <div className="card p-8 mb-8">
        <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </div>

      {/* Like */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            post.is_liked ? 'bg-red-900/50 text-red-400' : 'bg-gray-800 text-gray-400 hover:text-red-400'
          }`}
        >
          {post.is_liked ? '❤️' : '🤍'} {post.likes_count} Likes
        </button>
        <span className="text-gray-500">💬 {post.comments?.length} Comments</span>
      </div>

      {/* Comments */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Comments</h3>

        {user ? (
          <form onSubmit={handleComment} className="mb-6">
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
              className="input mb-2 resize-none"
            />
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="text-gray-500 text-sm mb-6">
            <Link to="/login" className="text-indigo-400">Login</Link> to leave a comment.
          </p>
        )}

        <div className="space-y-4">
          {post.comments?.map(c => (
            <div key={c.id} className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-indigo-700 flex items-center justify-center text-xs font-bold text-white">
                  {c.author?.username?.[0]?.toUpperCase()}
                </div>
                <span className="text-sm font-medium text-gray-300">{c.author?.username}</span>
                <span className="text-xs text-gray-500">{new Date(c.created_at).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-400 text-sm">{c.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
