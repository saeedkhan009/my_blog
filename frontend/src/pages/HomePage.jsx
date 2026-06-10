import { useState, useEffect } from 'react';
import api from '../lib/axios';
import PostCard from '../components/blog/PostCard';
import Pagination from '../components/blog/Pagination';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [page, selectedCategory]);

  const fetchCategories = async () => {
    const res = await api.get('/categories/');
    setCategories(res.data.results || res.data);
  };

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = { page };
      if (selectedCategory) params.category = selectedCategory;
      if (search) params.search = search;
      const res = await api.get('/posts/', { params });
      setPosts(res.data.results);
      setCount(res.data.count);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPosts();
  };

  return (
    <div>
      {/* Hero */}
      <div className="text-center py-12 mb-10">
        <h1 className="text-5xl font-black text-white mb-4">
          Developer <span className="text-indigo-400">Blog</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Tutorials, insights, and deep dives into Django, React, and modern web development.
        </p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input flex-1"
        />
        <button type="submit" className="btn-primary">Search</button>
      </form>

      <div className="flex gap-8">
        {/* Posts */}
        <div className="flex-1">
          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="card p-6 animate-pulse">
                  <div className="h-4 bg-gray-800 rounded w-3/4 mb-3"></div>
                  <div className="h-3 bg-gray-800 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-800 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="text-4xl mb-4">📝</p>
              <p>No posts found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map(post => <PostCard key={post.id} post={post} />)}
            </div>
          )}
          <Pagination page={page} count={count} onPageChange={setPage} />
        </div>

        {/* Sidebar */}
        <aside className="w-56 shrink-0 hidden lg:block">
          <div className="card p-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Categories</h3>
            <button
              onClick={() => { setSelectedCategory(''); setPage(1); }}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm mb-1 transition-colors ${
                !selectedCategory ? 'bg-indigo-900/50 text-indigo-300' : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              All Posts
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.slug); setPage(1); }}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm mb-1 transition-colors ${
                  selectedCategory === cat.slug ? 'bg-indigo-900/50 text-indigo-300' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
