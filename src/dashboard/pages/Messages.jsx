import { useState } from 'react';
import { Search, Phone, X, Send } from 'lucide-react';
import { patientMessages } from '../../data/mock';

const statusCfg = {
  new:       { label: 'New',       cls: 'bg-forest-100 text-forest-700' },
  responded: { label: 'Responded', cls: 'bg-cream-200 text-forest-500' },
};

function MessageDetail({ msg, onClose }) {
  const [reply, setReply] = useState('');
  const [sent, setSent]   = useState(false);
  const init = msg.name.split(' ').map(n => n[0]).join('').slice(0, 2);
  const s = statusCfg[msg.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white border border-cream-300 w-full max-w-lg shadow-dark">
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-forest-800 flex items-center justify-center text-gold-300 text-xs font-bold">{init}</div>
            <div>
              <div className="font-semibold text-forest-900 text-sm">{msg.name}</div>
              <div className="text-xs text-forest-400">{msg.phone} · {msg.date}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 ${s.cls}`}>{s.label}</span>
            <button onClick={onClose} className="p-1.5 text-forest-400 hover:text-forest-700 hover:bg-cream-100 transition-colors"><X size={15} /></button>
          </div>
        </div>

        <div className="p-6">
          <div className="text-xs font-semibold uppercase tracking-[0.1em] text-forest-500 mb-2">{msg.subject}</div>
          <div className="bg-cream-50 border border-cream-300 p-4 text-sm text-forest-700 leading-relaxed">{msg.message}</div>
        </div>

        {!sent ? (
          <div className="px-6 pb-6">
            <textarea rows={3} placeholder="Type your reply..." value={reply} onChange={(e) => setReply(e.target.value)} className="field resize-none text-sm mb-3" />
            <div className="flex gap-3">
              <button onClick={() => reply.trim() && setSent(true)} className="btn-forest text-sm py-2.5 flex-1 justify-center gap-2">
                <Send size={13} /> Send Reply
              </button>
              <a href={`tel:${msg.phone}`} className="btn-outline-forest text-sm py-2.5 flex-1 justify-center gap-2">
                <Phone size={13} /> Call Patient
              </a>
            </div>
          </div>
        ) : (
          <div className="px-6 pb-6">
            <div className="bg-green-50 border border-green-200 p-4 text-sm text-green-700 text-center">
              ✓ Reply sent to {msg.name}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Messages() {
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = patientMessages.filter((m) => {
    const match = m.name.toLowerCase().includes(search.toLowerCase()) || m.subject.toLowerCase().includes(search.toLowerCase());
    return match && (filter === 'all' || m.status === filter);
  });

  return (
    <div className="space-y-5">
      <div className="pb-5 border-b border-cream-300">
        <h1 className="font-display text-3xl text-forest-900 font-light">Patient Messages</h1>
        <p className="text-sm text-forest-500 mt-1">Read and respond to inquiries from patients.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-cream-300 p-4 text-center">
          <div className="font-display text-3xl text-gold-500 font-light">{patientMessages.filter(m=>m.status==='new').length}</div>
          <div className="text-xs text-forest-400 uppercase tracking-wide mt-1">Awaiting Response</div>
        </div>
        <div className="bg-white border border-cream-300 p-4 text-center">
          <div className="font-display text-3xl text-forest-900 font-light">{patientMessages.length}</div>
          <div className="text-xs text-forest-400 uppercase tracking-wide mt-1">Total Messages</div>
        </div>
      </div>

      <div className="bg-white border border-cream-300 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-300" />
          <input type="text" placeholder="Search by name or subject..." value={search} onChange={(e)=>setSearch(e.target.value)} className="field pl-9 py-2 text-sm" />
        </div>
        <div className="flex gap-2">
          {['all','new','responded'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors border capitalize ${filter===f ? 'bg-forest-800 text-cream-100 border-forest-800' : 'bg-white text-forest-600 border-cream-300 hover:border-forest-400'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((msg) => {
          const s = statusCfg[msg.status];
          const init = msg.name.split(' ').map(n => n[0]).join('').slice(0, 2);
          return (
            <div
              key={msg.id}
              onClick={() => setSelected(msg)}
              className={`bg-white border border-cream-300 p-4 cursor-pointer hover:border-gold-300 hover:shadow-card transition-all flex items-start gap-4 ${msg.status === 'new' ? 'border-l-4 border-l-gold-400' : ''}`}
            >
              <div className="w-9 h-9 bg-forest-800 flex items-center justify-center text-gold-300 text-[10px] font-bold flex-shrink-0">{init}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-semibold text-forest-900 text-sm">{msg.name}</span>
                    <span className="text-xs text-forest-400 ml-2">{msg.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 ${s.cls}`}>{s.label}</span>
                    <span className="text-xs text-forest-400">{msg.time}</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-forest-800 mt-0.5">{msg.subject}</div>
                <p className="text-xs text-forest-500 truncate mt-0.5">{msg.message}</p>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="bg-white border border-cream-300 p-10 text-center text-sm text-forest-400">No messages found.</div>
        )}
      </div>

      {selected && <MessageDetail msg={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
