import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts/my/').then(r => {
      setPosts(r.data.results || r.data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (slug) => {
    if (!confirm('Delete this post?')) return;
    await api.delete(`/posts/${slug}/`);
    setPosts(posts.filter(p => p.slug !== slug));
    toast.success('Post deleted');
  };

  const stats = {
    total: posts.length,
    published: posts.filter(p => p.status === 'published').length,
    draft: posts.filter(p => p.status === 'draft').length,
    likes: posts.reduce((acc, p) => acc + p.likes_count, 0),
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Welcome back, {user?.username}</p>
        </div>
        <Link to="/create" className="btn-primary">+ New Post</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Posts', value: stats.total, color: 'text-white' },
          { label: 'Published', value: stats.published, color: 'text-green-400' },
          { label: 'Drafts', value: stats.draft, color: 'text-yellow-400' },
          { label: 'Total Likes', value: stats.likes, color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-gray-500 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Posts Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-800">
          <h2 className="font-semibold text-white">My Posts</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : posts.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p className="text-4xl mb-3">✍️</p>
            <p>No posts yet. <Link to="/create" className="text-indigo-400">Create your first post!</Link></p>
          </div>
        ) : (
          <div className="divide-y divide-gray-800">
            {posts.map(post => (
              <div key={post.id} className="p-4 flex items-center gap-4 hover:bg-gray-800/30 transition-colors">
                <div className="flex-1 min-w-0">
                  <Link to={`/posts/${post.slug}`} className="font-medium text-gray-200 hover:text-indigo-400 transition-colors truncate block">
                    {post.title}
                  </Link>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${post.status === 'published' ? 'bg-green-900/50 text-green-400' : 'bg-yellow-900/50 text-yellow-400'}`}>
                      {post.status}
                    </span>
                    <span className="text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString()}</span>
                    <span className="text-xs text-gray-500">❤️ {post.likes_count} · 💬 {post.comments_count}</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link to={`/edit/${post.slug}`} className="text-xs btn-secondary py-1 px-3">Edit</Link>
                  <button onClick={() => handleDelete(post.slug)} className="text-xs bg-red-900/30 hover:bg-red-900/60 text-red-400 py-1 px-3 rounded-lg transition-colors">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
