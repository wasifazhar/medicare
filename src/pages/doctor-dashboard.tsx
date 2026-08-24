import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, CalendarCheck, Pill, FileBarChart,
  UserCircle, LogOut, Menu, X, Bell, Clock, ChevronRight,
  TrendingUp, Heart, Stethoscope, Activity, Star, MoreVertical,
} from 'lucide-react';
import { getStoredUser, clearAuth, type AuthUser } from '../lib/auth';
import icon from '../assets/icon.png';

const NAV_ITEMS = [
  { label: 'Dashboard',       path: '/doctor',               icon: LayoutDashboard, end: true },
  { label: "Today's Patients", path: '/doctor/patients',     icon: Users            },
  { label: 'Appointments',    path: '/doctor/appointments',  icon: CalendarCheck    },
  { label: 'Prescriptions',   path: '/doctor/prescriptions', icon: Pill             },
  { label: 'Reports',         path: '/doctor/reports',       icon: FileBarChart     },
  { label: 'Profile',         path: '/doctor/profile',       icon: UserCircle       },
];

const STATS = [
  { label: "Today's Patients", value: '18',   sub: '3 new',         icon: Users,         color: 'teal'   },
  { label: 'Appointments',     value: '24',   sub: '6 pending',     icon: CalendarCheck, color: 'blue'   },
  { label: 'Prescriptions',    value: '142',  sub: 'this month',    icon: Pill,          color: 'violet' },
  { label: 'Avg. Rating',      value: '4.9',  sub: '120 reviews',   icon: Star,          color: 'amber'  },
];

const TODAY_PATIENTS = [
  { name: 'Emily Carter',    age: 34, reason: 'Chest pain',      time: '09:00 AM', status: 'Seen'    },
  { name: 'James Wilson',    age: 52, reason: 'Follow-up',       time: '10:00 AM', status: 'Waiting' },
  { name: 'Aisha Rahman',    age: 28, reason: 'Skin rash',       time: '11:00 AM', status: 'Waiting' },
  { name: 'Carlos Mendez',   age: 45, reason: 'Blood pressure',  time: '12:30 PM', status: 'Upcoming'},
  { name: 'Olivia Thompson', age: 61, reason: 'Diabetes review', time: '02:00 PM', status: 'Upcoming'},
];

const APPOINTMENTS = [
  { patient: 'Noah Bennett',   date: 'Jun 29', time: '09:30 AM', type: 'Cardiology',   status: 'Confirmed'  },
  { patient: 'Sophia Lee',     date: 'Jun 29', time: '11:00 AM', type: 'General',      status: 'Pending'    },
  { patient: 'Liam Patel',     date: 'Jun 30', time: '10:00 AM', type: 'Follow-up',    status: 'Confirmed'  },
  { patient: 'Grace Kim',      date: 'Jul 01', time: '03:00 PM', type: 'Consultation', status: 'Confirmed'  },
];

const colorMap: Record<string, string> = {
  teal:   'bg-teal-50    text-teal-600    border-teal-100',
  blue:   'bg-blue-50    text-blue-600    border-blue-100',
  violet: 'bg-violet-50  text-violet-600  border-violet-100',
  amber:  'bg-amber-50   text-amber-600   border-amber-100',
};

const statusStyle = (s: string) => {
  switch (s) {
    case 'Seen':      return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case 'Waiting':   return 'bg-amber-50   text-amber-700   border border-amber-100';
    case 'Upcoming':  return 'bg-blue-50    text-blue-700    border border-blue-100';
    case 'Confirmed': return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case 'Pending':   return 'bg-amber-50   text-amber-700   border border-amber-100';
    default:          return 'bg-slate-100  text-slate-600';
  }
};

// ── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ user, onLogout, collapsed, onToggle }: {
  user: AuthUser; onLogout: () => void; collapsed: boolean; onToggle: () => void;
}) {
  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
      isActive ? 'bg-teal-600 text-white shadow-md shadow-teal-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
    }`;

  return (
    <aside className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-100 z-40 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-100">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <img src={icon} alt="MediCare" className="h-8 w-auto" />
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded-md">Doctor</span>
          </Link>
        )}
        <button onClick={onToggle} className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all ml-auto" aria-label="Toggle sidebar">
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
          <NavLink key={path} to={path} end={end} className={linkClass} title={collapsed ? label : undefined}>
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-3">
        <div className={`flex items-center gap-3 px-2 py-2 mb-1 ${collapsed ? 'justify-center' : ''}`}>
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 shadow">
            {initials}
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
              <p className="text-xs text-teal-500 font-medium">Doctor</p>
            </div>
          )}
        </div>
        <button onClick={onLogout} className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-all ${collapsed ? 'justify-center' : ''}`} title={collapsed ? 'Logout' : undefined}>
          <LogOut size={17} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

// ── Dashboard home ────────────────────────────────────────────────────────────
function DashboardHome({ user }: { user: AuthUser }) {
  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <p className="text-teal-200 text-sm mb-1">Good day,</p>
          <h2 className="text-2xl font-bold">Dr. {user.name.split(' ')[0]}</h2>
          <p className="text-teal-100 text-sm mt-1">You have <strong>18 patients</strong> scheduled today.</p>
        </div>
        <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/10 items-center justify-center">
          <Stethoscope size={32} className="text-white" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <span className={`w-11 h-11 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
                <Icon size={20} />
              </span>
              <TrendingUp size={14} className="text-teal-400 mt-1" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm font-medium text-slate-500 mt-0.5">{label}</p>
            <p className="text-xs text-slate-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Patients + Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Today's Patients */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-teal-600" />
              <h2 className="text-sm font-semibold text-slate-800">Today's Patients</h2>
            </div>
            <Link to="/doctor/patients" className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
              View all <ChevronRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {TODAY_PATIENTS.map((p, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {p.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                    <p className="text-xs text-slate-400">Age {p.age} · {p.reason}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs text-slate-400 flex items-center gap-1 justify-end"><Clock size={11} /> {p.time}</p>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusStyle(p.status)}`}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming appointments */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
            <CalendarCheck size={18} className="text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Upcoming Appointments</h2>
          </div>
          <div className="px-4 py-3 space-y-2">
            {APPOINTMENTS.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CalendarCheck size={15} className="text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{a.patient}</p>
                  <p className="text-xs text-slate-400">{a.type}</p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1"><Clock size={10} /> {a.date} · {a.time}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${statusStyle(a.status)}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Write Prescription', icon: Pill,         to: '/doctor/prescriptions', color: 'from-violet-500 to-violet-700' },
          { label: 'View Reports',       icon: FileBarChart, to: '/doctor/reports',        color: 'from-blue-500 to-blue-700'     },
          { label: 'Edit Profile',       icon: UserCircle,   to: '/doctor/profile',        color: 'from-teal-500 to-teal-700'    },
        ].map(({ label, icon: Icon, to, color }) => (
          <Link key={to} to={to} className={`flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br ${color} text-white hover:opacity-90 transition-opacity shadow-md`}>
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
              <Icon size={20} />
            </div>
            <span className="text-sm font-semibold">{label}</span>
            <ChevronRight size={16} className="ml-auto opacity-70" />
          </Link>
        ))}
      </div>
    </div>
  );
}

// ── Placeholder sub-pages ─────────────────────────────────────────────────────
function ComingSoon({ title, icon: Icon }: { title: string; icon: React.ElementType }) {
  return (
    <div className="flex flex-col items-center justify-center h-80 bg-white rounded-2xl border border-slate-100 shadow-sm text-center px-6">
      <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
        <Icon size={28} className="text-teal-500" />
      </div>
      <h2 className="text-lg font-bold text-slate-800 mb-1">{title}</h2>
      <p className="text-sm text-slate-400">This section is coming soon.</p>
    </div>
  );
}

// ── Content router ────────────────────────────────────────────────────────────
function DoctorContent({ user }: { user: AuthUser }) {
  const { pathname } = useLocation();
  if (pathname === '/doctor' || pathname === '/doctor/') return <DashboardHome user={user} />;
  if (pathname.startsWith('/doctor/patients'))     return <ComingSoon title="Today's Patients"  icon={Users}         />;
  if (pathname.startsWith('/doctor/appointments')) return <ComingSoon title="Appointments"      icon={CalendarCheck} />;
  if (pathname.startsWith('/doctor/prescriptions'))return <ComingSoon title="Prescriptions"     icon={Pill}          />;
  if (pathname.startsWith('/doctor/reports'))      return <ComingSoon title="Reports"           icon={FileBarChart}  />;
  if (pathname.startsWith('/doctor/profile'))      return <ComingSoon title="My Profile"        icon={UserCircle}    />;
  return <DashboardHome user={user} />;
}

function usePageTitle() {
  const { pathname } = useLocation();
  const found = NAV_ITEMS.find(n => n.end ? pathname === n.path : pathname.startsWith(n.path));
  return found?.label ?? 'Dashboard';
}

// ── Root export ───────────────────────────────────────────────────────────────
export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pageTitle = usePageTitle();

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored || stored.role !== 'doctor') {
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
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <Sidebar user={user} onLogout={handleLogout} collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64">
            <Sidebar user={user} onLogout={handleLogout} collapsed={false} onToggle={() => setMobileOpen(false)} />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      <main className="transition-all duration-300 min-h-screen" style={{ marginLeft: typeof window !== 'undefined' && window.innerWidth >= 768 ? sidebarW : 0 }}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-800">{pageTitle}</h1>
              <p className="text-xs text-slate-400">Doctor Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition-all" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <Link to="/doctor/profile" className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-teal-300 hover:bg-teal-50 transition-all">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                {user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
              </span>
              <span className="text-sm font-medium text-slate-700 hidden sm:block">{user.name}</span>
            </Link>
          </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto">
          <DoctorContent user={user} />
        </div>
      </main>
    </div>
  );
}
