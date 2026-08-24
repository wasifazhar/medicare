import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  FileText,
  Pill,
  CreditCard,
  Bell,
  UserCircle,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Activity,
  Clock,
  TrendingUp,
  Heart,
} from 'lucide-react';
import { getStoredUser, clearAuth, type AuthUser } from '../lib/auth';
import icon from '../assets/icon.png';

const NAV_ITEMS = [
  { label: 'Dashboard',       path: '/dashboard',              icon: LayoutDashboard },
  { label: 'Appointments',    path: '/dashboard/appointments', icon: CalendarCheck   },
  { label: 'Medical Records', path: '/dashboard/records',      icon: FileText        },
  { label: 'Prescriptions',   path: '/dashboard/prescriptions',icon: Pill            },
  { label: 'Bills',           path: '/dashboard/bills',        icon: CreditCard      },
  { label: 'Notifications',   path: '/dashboard/notifications',icon: Bell            },
  { label: 'Profile',         path: '/dashboard/profile',      icon: UserCircle      },
];

const STATS = [
  { label: 'Next Appointment', value: 'Jul 15', sub: 'Dr. Sarah Mitchell', icon: CalendarCheck, color: 'blue'   },
  { label: 'Active Rx',        value: '3',       sub: '2 renewals due',    icon: Pill,          color: 'violet' },
  { label: 'Pending Bills',    value: '$120',    sub: '1 invoice due',     icon: CreditCard,    color: 'amber'  },
  { label: 'Health Score',     value: '92%',     sub: 'Excellent',         icon: Heart,         color: 'emerald'},
];

const RECENT_APPOINTMENTS = [
  { doctor: 'Dr. Sarah Mitchell', dept: 'Cardiology',      date: 'Jun 20, 2026', status: 'Completed' },
  { doctor: 'Dr. James Okafor',   dept: 'General Practice',date: 'Jun 10, 2026', status: 'Completed' },
  { doctor: 'Dr. Priya Sharma',   dept: 'Dermatology',     date: 'May 28, 2026', status: 'Cancelled' },
];

const ACTIVITY = [
  { text: 'Lab results available',         time: '2h ago',   type: 'record' },
  { text: 'Prescription refilled',         time: '1d ago',   type: 'rx'     },
  { text: 'Invoice #1042 generated',       time: '3d ago',   type: 'bill'   },
  { text: 'Appointment reminder sent',     time: '5d ago',   type: 'appt'   },
];

const colorMap: Record<string, string> = {
  blue:   'bg-blue-50 text-blue-600 border-blue-100',
  violet: 'bg-violet-50 text-violet-600 border-violet-100',
  amber:  'bg-amber-50 text-amber-600 border-amber-100',
  emerald:'bg-emerald-50 text-emerald-600 border-emerald-100',
};

const statusStyle = (s: string) =>
  s === 'Completed'
    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
    : 'bg-red-50 text-red-600 border border-red-100';

function Sidebar({ user, onLogout, collapsed, onToggle }: {
  user: AuthUser;
  onLogout: () => void;
  collapsed: boolean;
  onToggle: () => void;
}) {
  const getInitials = (name: string) =>
    name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
      isActive
        ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-100 z-40 flex flex-col transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo + collapse toggle */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-100">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <img src={icon} alt="MediCare" className="h-8 w-auto" />
          </Link>
        )}
        <button
          onClick={onToggle}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/dashboard'}
            className={linkClass}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-slate-100 p-3">
        <div className={`flex items-center gap-3 px-2 py-2 mb-1 ${collapsed ? 'justify-center' : ''}`}>
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 shadow-md">
            {getInitials(user.name)}
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          )}
        </div>
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-all ${
            collapsed ? 'justify-center' : ''
          }`}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={17} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default function PatientDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored) {
      navigate('/login', { replace: true });
      return;
    }
    setUser(stored);
  }, [navigate]);

  const handleLogout = () => {
    clearAuth();
    window.dispatchEvent(new Event('medicare-auth-change'));
    navigate('/', { replace: true });
  };

  if (!user) return null;

  const sidebarW = collapsed ? 80 : 256;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          user={user}
          onLogout={handleLogout}
          collapsed={collapsed}
          onToggle={() => setCollapsed(c => !c)}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64">
            <Sidebar
              user={user}
              onLogout={handleLogout}
              collapsed={false}
              onToggle={() => setMobileSidebarOpen(false)}
            />
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main content */}
      <main
        className="transition-all duration-300"
        style={{ marginLeft: typeof window !== 'undefined' && window.innerWidth >= 768 ? sidebarW : 0 }}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-800">
                Good day, {user.name.split(' ')[0]} 👋
              </h1>
              <p className="text-xs text-slate-400">Here's your health overview</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition-all" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <Link
              to="/dashboard/profile"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                {user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
              </span>
              <span className="text-sm font-medium text-slate-700 hidden sm:block">{user.name}</span>
            </Link>
          </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-8">
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {STATS.map(({ label, value, sub, icon: Icon, color }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`w-11 h-11 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
                    <Icon size={20} />
                  </span>
                  <ChevronRight size={16} className="text-slate-300 mt-1" />
                </div>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
                <p className="text-sm font-medium text-slate-500 mt-0.5">{label}</p>
                <p className="text-xs text-slate-400 mt-1">{sub}</p>
              </div>
            ))}
          </div>

          {/* Recent Appointments + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Appointments */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <CalendarCheck size={18} className="text-blue-600" />
                  <h2 className="text-sm font-semibold text-slate-800">Recent Appointments</h2>
                </div>
                <Link
                  to="/dashboard/appointments"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View all <ChevronRight size={13} />
                </Link>
              </div>
              <div className="divide-y divide-slate-50">
                {RECENT_APPOINTMENTS.map((appt, i) => (
                  <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Activity size={16} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{appt.doctor}</p>
                        <p className="text-xs text-slate-400">{appt.dept}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 flex items-center gap-1 justify-end mb-1">
                        <Clock size={11} /> {appt.date}
                      </p>
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusStyle(appt.status)}`}>
                        {appt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity feed */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
                <TrendingUp size={18} className="text-violet-500" />
                <h2 className="text-sm font-semibold text-slate-800">Recent Activity</h2>
              </div>
              <div className="px-6 py-4 space-y-4">
                {ACTIVITY.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-slate-700">{item.text}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
            <h2 className="text-base font-bold mb-1">Need help?</h2>
            <p className="text-sm text-blue-200 mb-4">Book a new appointment or contact support.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-white text-blue-700 font-semibold text-sm rounded-xl hover:bg-blue-50 transition-all shadow-md"
              >
                Book Appointment
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-white/10 border border-white/20 text-white font-semibold text-sm rounded-xl hover:bg-white/20 transition-all"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
