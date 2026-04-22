import { useState } from 'react';
import { Plus, Edit2, Trash2, X, CheckCircle2 } from 'lucide-react';
import { healthTips as initial } from '../../data/mock';

function PostForm({ post, onSave, onClose }) {
  const [form, setForm] = useState(post || { title:'', category:'General Health', summary:'', author:'Dr. Uwimana', image:'' });
  const cats = ['General Health','Cardiology','Child Health','Natural Wellness','Dental','Preventive Care'];
  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white border border-cream-300 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-dark">
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-300">
          <h2 className="font-serif text-xl text-forest-900">{post ? 'Edit Article' : 'New Article'}</h2>
          <button onClick={onClose} className="p-1.5 text-forest-400 hover:text-forest-700 hover:bg-cream-100 transition-colors"><X size={15} /></button>
        </div>
        <div className="p-6 space-y-4">
          {[
            { l:'Title',    f:'title',   ph:'Article title...',   type:'text' },
            { l:'Author',   f:'author',  ph:'Dr. ...',            type:'text' },
            { l:'Image URL',f:'image',   ph:'https://...',        type:'url'  },
          ].map(({ l, f, ph, type }) => (
            <div key={f}>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-600 mb-1.5">{l}</label>
              <input type={type} className="field text-sm" placeholder={ph} value={form[f]} onChange={set(f)} />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-600 mb-1.5">Category</label>
            <select className="field text-sm" value={form.category} onChange={set('category')}>
              {cats.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-600 mb-1.5">Summary</label>
            <textarea rows={3} className="field text-sm resize-none" placeholder="Short description..." value={form.summary} onChange={set('summary')} />
          </div>
        </div>
        <div className="px-6 pb-6 flex gap-3 border-t border-cream-300 pt-5">
          <button onClick={() => onSave(form)} className="btn-forest text-sm py-2.5 flex-1 justify-center">
            {post ? 'Save Changes' : 'Publish Article'}
          </button>
          <button onClick={onClose} className="btn-outline-forest text-sm py-2.5 flex-1 justify-center">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function HealthUpdates() {
  const [posts, setPosts]     = useState(initial);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [deleted, setDeleted] = useState([]);
  const [saved, setSaved]     = useState(null);

  const handleSave = (form) => {
    if (editing) {
      setPosts(p => p.map(t => t.id === editing.id ? { ...t, ...form } : t));
      setSaved(editing.id);
    } else {
      const n = { ...form, id: Date.now(), date: new Date().toLocaleDateString('en-GB', { day:'numeric',month:'long',year:'numeric' }), readTime:'3 min read', content:form.summary, featured:false, image: form.image || 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=500&fit=crop' };
      setPosts(p => [n, ...p]);
      setSaved(n.id);
    }
    setEditing(null); setCreating(false);
    setTimeout(() => setSaved(null), 2500);
  };

  const handleDelete = (id) => {
    setDeleted(d => [...d, id]);
    setTimeout(() => { setPosts(p => p.filter(t => t.id !== id)); setDeleted(d => d.filter(i => i !== id)); }, 400);
  };

  return (
    <div className="space-y-5">
      <div className="pb-5 border-b border-cream-300 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-forest-900 font-light">Health Updates</h1>
          <p className="text-sm text-forest-500 mt-1">Create and manage health articles that appear on the public website.</p>
        </div>
        <button onClick={() => setCreating(true)} className="btn-forest text-sm py-2.5 gap-2 shrink-0">
          <Plus size={15} /> New Article
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { l:'Total Articles', v: posts.length },
          { l:'Featured',       v: posts.filter(p => p.featured).length },
          { l:'Categories',     v: [...new Set(posts.map(p => p.category))].length },
        ].map((s) => (
          <div key={s.l} className="bg-white border border-cream-300 p-4 text-center">
            <div className="font-display text-3xl text-forest-900 font-light">{s.v}</div>
            <div className="text-xs text-forest-400 uppercase tracking-wide mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {posts.map((post) => (
          <div key={post.id} className={`bg-white border border-cream-300 p-4 flex gap-4 items-start transition-all duration-300 ${deleted.includes(post.id) ? 'opacity-0 scale-95' : ''}`}>
            <div className="img-zoom w-16 h-16 flex-shrink-0 overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-gold-600 bg-gold-50 px-2 py-0.5 inline-block mb-1">{post.category}</span>
                  <h3 className="font-medium text-forest-900 text-sm">{post.title}</h3>
                  <p className="text-xs text-forest-400 mt-0.5">{post.author} · {post.date} · {post.readTime}</p>
                </div>
                {saved === post.id && (
                  <span className="flex items-center gap-1 text-xs text-green-600 flex-shrink-0">
                    <CheckCircle2 size={12} /> Saved
                  </span>
                )}
              </div>
              <p className="text-xs text-forest-500 mt-1.5 line-clamp-2">{post.summary}</p>
            </div>
            <div className="flex flex-col gap-1.5 flex-shrink-0">
              <button onClick={() => setEditing(post)} className="p-2 text-forest-400 hover:text-forest-700 hover:bg-cream-100 transition-colors border border-cream-300" title="Edit">
                <Edit2 size={13} />
              </button>
              <button onClick={() => handleDelete(post.id)} className="p-2 text-forest-400 hover:text-red-600 hover:bg-red-50 transition-colors border border-cream-300" title="Delete">
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {(editing || creating) && (
        <PostForm post={editing || null} onSave={handleSave} onClose={() => { setEditing(null); setCreating(false); }} />
      )}
    </div>
  );
}
