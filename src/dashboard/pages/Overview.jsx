import { Link } from 'react-router-dom';
import { Calendar, MessageSquare, Users, TrendingUp, ArrowRight, Clock, ArrowUpRight } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { dashboardStats, appointmentRequests, patientMessages, visitorData } from '../../data/mock';

const statusBadge = {
  confirmed: 'bg-green-100 text-green-700',
  pending:   'bg-gold-100 text-gold-700',
  urgent:    'bg-red-100 text-red-700',
  new:       'bg-forest-100 text-forest-700',
  responded: 'bg-cream-200 text-forest-500',
};
const statusLabel = { confirmed:'Confirmed', pending:'Pending', urgent:'Urgent', new:'New', responded:'Responded' };

function StatCard({ icon: Icon, label, value, sub, color, to }) {
  const colorMap = {
    forest: 'bg-forest-50 text-forest-700',
    gold:   'bg-gold-50 text-gold-600',
    green:  'bg-green-50 text-green-700',
    earth:  'bg-orange-50 text-orange-600',
  };
  return (
    <Link to={to} className="bg-white border border-cream-300 p-5 block group hover:border-gold-300 hover:shadow-card transition-all duration-200">
      <div className="flex items-start justify-between mb-5">
        <div className={`w-9 h-9 flex items-center justify-center ${colorMap[color]}`}>
          <Icon size={18} />
        </div>
        <ArrowUpRight size={14} className="text-cream-300 group-hover:text-gold-400 transition-colors" />
      </div>
      <div className="font-display text-4xl text-forest-900 font-light mb-1">{value}</div>
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-forest-700 mb-1">{label}</div>
      <div className="text-xs text-forest-400">{sub}</div>
    </Link>
  );
}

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

export default function Overview() {
  const upcoming = appointmentRequests.slice(0, 5);
  const recentMsgs = patientMessages.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-5 border-b border-cream-300">
        <h1 className="font-display text-3xl text-forest-900 font-light">Good morning, Dr. Uwimana</h1>
        <p className="text-sm text-forest-500 mt-1">Here's what's happening at Demo Clinic today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Calendar}      label="Appointments"      value={dashboardStats.totalAppointments} sub={`${dashboardStats.newAppointments} new this week`}     color="forest" to="/dashboard/appointments" />
        <StatCard icon={MessageSquare} label="Messages"          value={dashboardStats.totalMessages}     sub={`${dashboardStats.newMessages} awaiting reply`}       color="gold"   to="/dashboard/messages" />
        <StatCard icon={Users}         label="Subscribers"       value={dashboardStats.totalSubscribers}  sub={`${dashboardStats.activeSubscribers} active`}          color="green"  to="/dashboard/subscribers" />
        <StatCard icon={TrendingUp}    label="Monthly Visitors"  value={dashboardStats.monthlyVisitors}   sub={`↑ ${dashboardStats.visitorGrowth}% vs last month`}   color="earth"  to="/dashboard/analytics" />
      </div>

      {/* Chart + Messages */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-cream-300 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-lg text-forest-900">Website Visitors & Appointments</h2>
            <span className="text-xs text-forest-400 uppercase tracking-wide">Last 7 months</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={visitorData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#123727" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#123727" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#D4941F" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#D4941F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EDE8E0" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:'#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="visitors"     stroke="#123727" strokeWidth={2} fill="url(#gV)" name="Visitors" />
              <Area type="monotone" dataKey="appointments" stroke="#D4941F" strokeWidth={2} fill="url(#gA)" name="Appointments" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent messages */}
        <div className="bg-white border border-cream-300 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-lg text-forest-900">Recent Messages</h2>
            <Link to="/dashboard/messages" className="text-xs text-gold-600 hover:text-gold-700 uppercase tracking-wide">View all →</Link>
          </div>
          <div className="space-y-3 flex-1">
            {recentMsgs.map((msg) => {
              const init = msg.name.split(' ').map(n => n[0]).join('').slice(0, 2);
              return (
                <div key={msg.id} className="flex items-start gap-3 py-2.5 border-b border-cream-200 last:border-0">
                  <div className="w-8 h-8 bg-forest-800 flex items-center justify-center text-gold-300 text-[10px] font-bold flex-shrink-0">
                    {init}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-forest-900 truncate">{msg.name}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 ${statusBadge[msg.status]} flex-shrink-0`}>
                        {statusLabel[msg.status]}
                      </span>
                    </div>
                    <p className="text-xs text-forest-500 truncate mt-0.5">{msg.subject}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appointments table */}
      <div className="bg-white border border-cream-300 p-5">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-lg text-forest-900">Upcoming Appointments</h2>
          <Link to="/dashboard/appointments" className="text-xs text-gold-600 hover:text-gold-700 uppercase tracking-wide">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-300">
                {['Patient', 'Date & Time', 'Service', 'Doctor', 'Status'].map((h) => (
                  <th key={h} className="text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-forest-400 pb-3 pr-5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {upcoming.map((appt) => (
                <tr key={appt.id} className="hover:bg-cream-50 transition-colors">
                  <td className="py-3 pr-5 font-medium text-forest-900 text-sm">{appt.name}</td>
                  <td className="py-3 pr-5 text-forest-500 text-xs whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Clock size={11} className="text-gold-400" />
                      {appt.date} · {appt.time}
                    </div>
                  </td>
                  <td className="py-3 pr-5 text-forest-500 text-xs">{appt.service}</td>
                  <td className="py-3 pr-5 text-forest-500 text-xs">{appt.doctor}</td>
                  <td className="py-3">
                    <span className={`text-[10px] font-medium px-2 py-0.5 uppercase tracking-wide ${statusBadge[appt.status]}`}>
                      {statusLabel[appt.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
