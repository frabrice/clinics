import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, MessageSquare, FileText,
  Users, BarChart2, Menu, X, Bell, ChevronLeft,
} from 'lucide-react';

const navItems = [
  { label: 'Overview',       to: '/dashboard',                 icon: LayoutDashboard, end: true },
  { label: 'Appointments',   to: '/dashboard/appointments',    icon: Calendar,        badge: 4 },
  { label: 'Messages',       to: '/dashboard/messages',        icon: MessageSquare,   badge: 3 },
  { label: 'Health Updates', to: '/dashboard/health-updates',  icon: FileText },
  { label: 'Subscribers',    to: '/dashboard/subscribers',     icon: Users },
  { label: 'Analytics',      to: '/dashboard/analytics',       icon: BarChart2 },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-forest-900">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-forest-700/60">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-forest-700 flex items-center justify-center group-hover:bg-forest-600 transition-colors">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path d="M12 4v16M4 12h16" stroke="#D4941F" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div className="text-xs font-semibold text-cream-100 tracking-wide">Demo Clinic</div>
            <div className="text-[10px] text-cream-300/50 uppercase tracking-[0.12em]">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2.5 text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-gold-400/15 text-gold-300 border-l-2 border-gold-400'
                  : 'text-cream-300/70 hover:bg-forest-800 hover:text-cream-100 border-l-2 border-transparent'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <item.icon size={16} />
              {item.label}
            </span>
            {item.badge && (
              <span className="bg-gold-400 text-forest-900 text-[10px] font-bold w-5 h-5 flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 pt-4 border-t border-forest-700/60 space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 text-xs text-cream-300/50 hover:text-cream-200 hover:bg-forest-800 transition-colors"
        >
          <ChevronLeft size={14} />
          Back to Website
        </Link>
        <div className="px-3 py-2.5 flex items-center gap-3">
          <div className="w-7 h-7 bg-forest-700 flex items-center justify-center text-gold-300 text-[10px] font-bold">
            AU
          </div>
          <div>
            <div className="text-xs font-medium text-cream-200">Dr. Uwimana</div>
            <div className="text-[10px] text-cream-300/50">Administrator</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 fixed top-0 left-0 bottom-0 z-30 shadow-dark">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-60 h-full z-50 shadow-dark">
            <SidebarContent />
            <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 p-1.5 text-cream-300/50 hover:text-cream-100">
              <X size={18} />
            </button>
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="bg-white border-b border-cream-300 px-5 sm:px-7 h-14 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-forest-600 hover:bg-cream-100 transition-colors">
              <Menu size={20} />
            </button>
            <span className="hidden sm:block text-xs text-forest-400 uppercase tracking-[0.12em]">
              {new Date().toLocaleDateString('en-RW', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-forest-400 hover:text-forest-700 hover:bg-cream-100 transition-colors">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-400" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-cream-300">
              <div className="w-7 h-7 bg-forest-800 flex items-center justify-center text-gold-300 text-[10px] font-bold">
                AU
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-forest-900">Dr. Uwimana</div>
                <div className="text-[10px] text-forest-400 uppercase tracking-wide">Admin</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
