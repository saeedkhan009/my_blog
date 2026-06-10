import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../lib/axios';
import toast from 'react-hot-toast';

export default function PostFormPage() {
  const { slug } = useParams();
  const isEdit = Boolean(slug);
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', slug: '', content: '', excerpt: '', category_id: '', tag_ids: [], status: 'draft' });
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/categories/').then(r => setCategories(r.data.results || r.data));
    api.get('/tags/').then(r => setTags(r.data.results || r.data));
    if (isEdit) {
      api.get(`/posts/${slug}/`).then(r => {
        const p = r.data;
        setForm({
          title: p.title, slug: p.slug, content: p.content,
          excerpt: p.excerpt || '', category_id: p.category?.id || '',
          tag_ids: p.tags?.map(t => t.id) || [], status: p.status
        });
      });
    }
  }, [slug]);

  const autoSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const handleTitleChange = (e) => {
    const t = e.target.value;
    setForm(f => ({ ...f, title: t, slug: isEdit ? f.slug : autoSlug(t) }));
  };

  const toggleTag = (id) => {
    setForm(f => ({ ...f, tag_ids: f.tag_ids.includes(id) ? f.tag_ids.filter(t => t !== id) : [...f.tag_ids, id] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { ...form, category_id: form.category_id || null };
    try {
      if (isEdit) {
        await api.patch(`/posts/${slug}/`, payload);
        toast.success('Post updated!');
        navigate(`/posts/${form.slug}`);
      } else {
        const res = await api.post('/posts/', payload);
        toast.success('Post created!');
        navigate(`/posts/${res.data.slug}`);
      }
    } catch (err) {
      const msg = err.response?.data ? Object.values(err.response.data).flat().join(' ') : 'Error saving post';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">{isEdit ? 'Edit Post' : 'Create New Post'}</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-gray-400 mb-1 block">Title</label>
          <input value={form.title} onChange={handleTitleChange} required className="input" placeholder="Post title..." />
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-1 block">Slug</label>
          <input value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required className="input font-mono text-sm" />
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-1 block">Excerpt</label>
          <textarea value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} rows={2} className="input resize-none" placeholder="Short description..." />
        </div>

        <div>
          <label className="text-sm text-gray-400 mb-1 block">Content</label>
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required rows={12} className="input resize-y font-mono text-sm" placeholder="Write your post..." />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Category</label>
            <select value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })} className="input">
              <option value="">No category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Status</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        {tags.length > 0 && (
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Tags</label>
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    form.tag_ids.includes(tag.id) ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  #{tag.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
}
