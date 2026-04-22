import { useState } from 'react';
import { Search, Mail, UserCheck, UserX, Download, ArrowRight } from 'lucide-react';
import { subscribers } from '../../data/mock';

export default function Subscribers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = subscribers.filter((s) => {
    const match = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    return match && (filter === 'all' || s.status === filter);
  });
  const active = subscribers.filter(s => s.status === 'active').length;

  return (
    <div className="space-y-5">
      <div className="pb-5 border-b border-cream-300 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-forest-900 font-light">Subscribers</h1>
          <p className="text-sm text-forest-500 mt-1">Email list for health updates and clinic announcements.</p>
        </div>
        <button className="btn-outline-forest text-sm py-2.5 gap-2 shrink-0">
          <Download size={14} /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-cream-300 p-5 text-center">
          <div className="font-display text-4xl text-forest-900 font-light mb-1">{subscribers.length}</div>
          <div className="text-xs text-forest-400 uppercase tracking-wide">Total</div>
        </div>
        <div className="bg-white border border-cream-300 p-5 text-center">
          <div className="font-display text-4xl text-green-600 font-light mb-1">{active}</div>
          <div className="text-xs text-forest-400 uppercase tracking-wide">Active</div>
        </div>
        <div className="bg-white border border-cream-300 p-5 text-center">
          <div className="font-display text-4xl text-forest-900 font-light mb-1">{subscribers.length - active}</div>
          <div className="text-xs text-forest-400 uppercase tracking-wide">Unsubscribed</div>
        </div>
      </div>

      {/* Growth banner */}
      <div className="bg-forest-800 border border-forest-700 p-4 flex items-center gap-4">
        <div className="w-8 h-8 bg-gold-400 flex items-center justify-center flex-shrink-0">
          <Mail size={16} className="text-forest-900" />
        </div>
        <p className="text-sm text-cream-200 flex-1">
          <span className="text-gold-300 font-semibold">+5 new subscribers</span> this month — 37% growth. Send a health update to keep your audience engaged.
        </p>
        <button className="btn-gold text-xs py-2 px-5 shrink-0 gap-1.5">
          Send Update <ArrowRight size={12} />
        </button>
      </div>

      <div className="bg-white border border-cream-300 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-300" />
          <input type="text" placeholder="Search by name or email..." value={search} onChange={(e)=>setSearch(e.target.value)} className="field pl-9 py-2 text-sm" />
        </div>
        <div className="flex gap-2">
          {['all','active','unsubscribed'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors border capitalize ${filter===f ? 'bg-forest-800 text-cream-100 border-forest-800' : 'bg-white text-forest-600 border-cream-300 hover:border-forest-400'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-cream-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-cream-50 border-b border-cream-300">
              <tr>
                {['#','Name','Email','Joined','Status'].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-forest-400 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {filtered.map((sub, i) => (
                <tr key={sub.id} className="hover:bg-cream-50 transition-colors">
                  <td className="px-4 py-3 text-xs text-forest-300">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-forest-800 flex items-center justify-center text-gold-300 text-[10px] font-bold">
                        {sub.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="font-medium text-forest-900 text-sm">{sub.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-forest-500">{sub.email}</td>
                  <td className="px-4 py-3 text-xs text-forest-500 whitespace-nowrap">{sub.joinDate}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 inline-flex items-center gap-1 ${sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-cream-200 text-forest-500'}`}>
                      {sub.status === 'active' ? <UserCheck size={10}/> : <UserX size={10}/>}
                      {sub.status === 'active' ? 'Active' : 'Unsubscribed'}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-forest-400">No subscribers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
