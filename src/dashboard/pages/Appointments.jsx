import { useState } from 'react';
import { Search, Phone, Calendar, X, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { appointmentRequests } from '../../data/mock';

const statusCfg = {
  confirmed: { label: 'Confirmed', cls: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  pending:   { label: 'Pending',   cls: 'bg-gold-100 text-gold-700',   icon: Clock },
  urgent:    { label: 'Urgent',    cls: 'bg-red-100 text-red-700',     icon: AlertCircle },
};

function Modal({ appt, onClose }) {
  const s = statusCfg[appt.status];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white border border-cream-300 w-full max-w-md p-7 shadow-dark">
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 text-forest-400 hover:text-forest-700 hover:bg-cream-100 transition-colors">
          <X size={16} />
        </button>
        <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-1 ${s.cls} inline-flex items-center gap-1 mb-5`}>
          <s.icon size={11} /> {s.label}
        </span>
        <h2 className="font-display text-3xl text-forest-900 font-light mb-5">{appt.name}</h2>
        <div className="space-y-3 text-sm border-t border-cream-300 pt-5">
          {[
            ['Phone',   appt.phone],
            ['Service', appt.service],
            ['Doctor',  appt.doctor],
            ['Date',    `${appt.date} at ${appt.time}`],
            ['Reason',  appt.reason],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2 border-b border-cream-200 last:border-0">
              <span className="text-forest-400 text-xs uppercase tracking-wide flex-shrink-0">{k}</span>
              <span className="text-forest-900 text-right font-medium">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <a href={`tel:${appt.phone}`} className="btn-forest text-sm py-2.5 flex-1 justify-center gap-2">
            <Phone size={14} /> Call Patient
          </a>
          <button className="btn-outline-forest text-sm py-2.5 flex-1 justify-center">Mark Confirmed</button>
        </div>
      </div>
    </div>
  );
}

export default function Appointments() {
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = appointmentRequests.filter((a) => {
    const match = a.name.toLowerCase().includes(search.toLowerCase()) || a.reason.toLowerCase().includes(search.toLowerCase()) || a.service.toLowerCase().includes(search.toLowerCase());
    return match && (filter === 'all' || a.status === filter);
  });

  return (
    <div className="space-y-5">
      <div className="pb-5 border-b border-cream-300">
        <h1 className="font-display text-3xl text-forest-900 font-light">Appointment Requests</h1>
        <p className="text-sm text-forest-500 mt-1">Review, confirm, and manage all incoming appointment requests.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { l: 'Total',     v: appointmentRequests.length,                                   c: 'text-forest-900' },
          { l: 'Pending',   v: appointmentRequests.filter(a => a.status==='pending').length,  c: 'text-gold-600' },
          { l: 'Urgent',    v: appointmentRequests.filter(a => a.status==='urgent').length,   c: 'text-red-600' },
        ].map((s) => (
          <div key={s.l} className="bg-white border border-cream-300 p-4 text-center">
            <div className={`font-display text-3xl font-light ${s.c}`}>{s.v}</div>
            <div className="text-xs text-forest-400 uppercase tracking-wide mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-cream-300 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-300" />
          <input type="text" placeholder="Search patient, service, or reason..." value={search} onChange={(e)=>setSearch(e.target.value)} className="field pl-9 py-2 text-sm" />
        </div>
        <div className="flex gap-2">
          {['all','pending','confirmed','urgent'].map((f) => (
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
                {['Patient', 'Phone', 'Service', 'Reason', 'Date & Time', 'Doctor', 'Status', ''].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-forest-400 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {filtered.map((appt) => {
                const s = statusCfg[appt.status];
                return (
                  <tr key={appt.id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-forest-900">{appt.name}</td>
                    <td className="px-4 py-3">
                      <a href={`tel:${appt.phone}`} className="text-xs text-forest-500 flex items-center gap-1.5 hover:text-gold-600 transition-colors whitespace-nowrap">
                        <Phone size={11} /> {appt.phone}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-xs text-forest-500 whitespace-nowrap">{appt.service}</td>
                    <td className="px-4 py-3 text-xs text-forest-500 max-w-[150px] truncate">{appt.reason}</td>
                    <td className="px-4 py-3 text-xs text-forest-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5"><Calendar size={11} className="text-gold-400" /> {appt.date} · {appt.time}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-forest-500 whitespace-nowrap">{appt.doctor}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 inline-flex items-center gap-1 ${s.cls}`}>
                        <s.icon size={10} /> {s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelected(appt)} className="text-xs text-gold-600 hover:text-gold-700 font-medium">View →</button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-forest-400">No appointments match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <Modal appt={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
