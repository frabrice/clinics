import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { TrendingUp, Users, Calendar, Eye } from 'lucide-react';
import { visitorData, serviceViews, dashboardStats } from '../../data/mock';

const COLORS = ['#123727', '#D4941F', '#1E5038', '#E3AC3A', '#2E6B4F', '#8D5B13'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-cream-300 px-4 py-3 text-xs shadow-card">
      <p className="font-semibold text-forest-700 mb-1">{label}</p>
      {payload.map((e) => (
        <p key={e.name} style={{ color: e.color }}>{e.name}: <strong>{e.value}</strong></p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const totalVisitors = visitorData.reduce((s, d) => s + d.visitors, 0);
  const totalAppts    = visitorData.reduce((s, d) => s + d.appointments, 0);
  const totalViews    = serviceViews.reduce((s, d) => s + d.views, 0);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-cream-300">
        <h1 className="font-display text-3xl text-forest-900 font-light">Analytics</h1>
        <p className="text-sm text-forest-500 mt-1">Website performance and patient engagement overview.</p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: 'Total Visitors (7 mo)', value: totalVisitors.toLocaleString(), sub: `↑ ${dashboardStats.visitorGrowth}% this month`,   color: 'bg-forest-50 text-forest-700' },
          { icon: Calendar,   label: 'Appointments (7 mo)',  value: totalAppts,                        sub: `Avg ${Math.round(totalAppts/7)}/month`,           color: 'bg-gold-50 text-gold-600' },
          { icon: Eye,        label: 'Service Page Views',   value: totalViews.toLocaleString(),       sub: 'Across all services',                             color: 'bg-blue-50 text-blue-600' },
          { icon: Users,      label: 'Active Subscribers',   value: dashboardStats.activeSubscribers,  sub: `of ${dashboardStats.totalSubscribers} total`,     color: 'bg-green-50 text-green-700' },
        ].map((k) => (
          <div key={k.label} className="bg-white border border-cream-300 p-5 hover:border-gold-300 transition-colors">
            <div className={`w-9 h-9 flex items-center justify-center mb-4 ${k.color}`}>
              <k.icon size={17} />
            </div>
            <div className="font-display text-3xl text-forest-900 font-light mb-0.5">{k.value}</div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-0.5">{k.label}</div>
            <div className="text-xs text-forest-400">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Visitor trend */}
      <div className="bg-white border border-cream-300 p-5">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-lg text-forest-900">Visitor Trends</h2>
          <span className="text-xs text-forest-400 uppercase tracking-wide">Oct 2025 – Apr 2026</span>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={visitorData} margin={{ top:5, right:10, left:-20, bottom:0 }}>
            <defs>
              <linearGradient id="gV2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#123727" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#123727" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gA2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#D4941F" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#D4941F" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#EDE8E0" />
            <XAxis dataKey="month" tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="visitors"     stroke="#123727" strokeWidth={2.5} fill="url(#gV2)" name="Visitors" />
            <Area type="monotone" dataKey="appointments" stroke="#D4941F" strokeWidth={2.5} fill="url(#gA2)" name="Appointments" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Bar */}
        <div className="bg-white border border-cream-300 p-5">
          <h2 className="font-serif text-lg text-forest-900 mb-5">Monthly Appointments</h2>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={visitorData} margin={{ top:5, right:5, left:-20, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EDE8E0" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="appointments" fill="#123727" radius={[2,2,0,0]} name="Appointments" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div className="bg-white border border-cream-300 p-5">
          <h2 className="font-serif text-lg text-forest-900 mb-5">Most Viewed Services</h2>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={serviceViews} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="views" nameKey="name">
                {serviceViews.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v.toLocaleString()} views`, n]} />
              <Legend iconType="circle" iconSize={7} formatter={(v) => <span style={{ fontSize:10, color:'#6b7280' }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown */}
      <div className="bg-white border border-cream-300 p-5">
        <h2 className="font-serif text-lg text-forest-900 mb-5">Service Page Performance</h2>
        <div className="space-y-4">
          {serviceViews.map((svc, i) => {
            const pct = Math.round((svc.views / totalViews) * 100);
            return (
              <div key={svc.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-forest-700 font-medium">{svc.name}</span>
                  <span className="text-xs text-forest-500">{svc.views.toLocaleString()} views · {pct}%</span>
                </div>
                <div className="h-1.5 bg-cream-200 overflow-hidden">
                  <div className="h-full transition-all duration-700" style={{ width:`${pct}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
