import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  Building2,
  CalendarCheck,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  TrendingUp,
  TrendingDown,
  Activity,
  UserPlus,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Search,
  Filter,
  MoreVertical,
  Star,
  AlertCircle,
} from 'lucide-react';
import { getStoredUser, clearAuth, type AuthUser } from '../lib/auth';
import icon from '../assets/icon.png';
import DoctorsManagement from '../components/admin/DoctorsManagement';
import PatientsManagement from '../components/admin/PatientsManagement';

// ── Sidebar config ───────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Dashboard',    path: '/admin',              icon: LayoutDashboard, end: true },
  { label: 'Doctors',      path: '/admin/doctors',      icon: Stethoscope             },
  { label: 'Patients',     path: '/admin/patients',     icon: Users                   },
  { label: 'Departments',  path: '/admin/departments',  icon: Building2               },
  { label: 'Appointments', path: '/admin/appointments', icon: CalendarCheck            },
  { label: 'Billing',      path: '/admin/billing',      icon: CreditCard              },
  { label: 'Analytics',    path: '/admin/analytics',    icon: BarChart3               },
  { label: 'Settings',     path: '/admin/settings',     icon: Settings                },
];

// ── Dummy data ───────────────────────────────────────────────────────────────

const STATS = [
  { label: 'Total Patients',    value: '2,847', delta: '+12%',  up: true,  icon: Users,         color: 'blue'   },
  { label: 'Active Doctors',    value: '48',    delta: '+3',    up: true,  icon: Stethoscope,   color: 'emerald'},
  { label: 'Appointments Today',value: '134',   delta: '-8%',   up: false, icon: CalendarCheck, color: 'violet' },
  { label: 'Revenue (Jun)',     value: '$48.2K', delta: '+22%', up: true,  icon: CreditCard,    color: 'amber'  },
];

const RECENT_APPOINTMENTS = [
  { patient: 'Emily Carter',    doctor: 'Dr. Sarah Mitchell', dept: 'Cardiology',  time: '09:00 AM', status: 'Confirmed'  },
  { patient: 'James Wilson',    doctor: 'Dr. James Okafor',   dept: 'Neurology',   time: '10:30 AM', status: 'Pending'    },
  { patient: 'Aisha Rahman',    doctor: 'Dr. Priya Sharma',   dept: 'Dermatology', time: '11:00 AM', status: 'Confirmed'  },
  { patient: 'Carlos Mendez',   doctor: 'Dr. Liu Wei',        dept: 'Orthopedics', time: '02:00 PM', status: 'Cancelled'  },
  { patient: 'Olivia Thompson', doctor: 'Dr. Sarah Mitchell', dept: 'Cardiology',  time: '03:30 PM', status: 'Confirmed'  },
];

const RECENT_DOCTORS = [
  { name: 'Dr. Sarah Mitchell', dept: 'Cardiology',  patients: 312, rating: 4.9, status: 'Active'   },
  { name: 'Dr. James Okafor',   dept: 'Neurology',   patients: 278, rating: 4.8, status: 'Active'   },
  { name: 'Dr. Priya Sharma',   dept: 'Dermatology', patients: 201, rating: 4.7, status: 'On Leave'  },
  { name: 'Dr. Liu Wei',        dept: 'Orthopedics', patients: 185, rating: 4.6, status: 'Active'   },
];

const ACTIVITY_FEED = [
  { text: 'New patient registered: Aisha Rahman',      time: '5 min ago',  type: 'patient' },
  { text: 'Dr. Sarah Mitchell added by admin',         time: '1 hr ago',   type: 'doctor'  },
  { text: 'Invoice #2041 paid by James Wilson',        time: '2 hr ago',   type: 'billing' },
  { text: 'Appointment cancelled: Carlos Mendez',      time: '3 hr ago',   type: 'appt'    },
  { text: 'New department added: Rheumatology',        time: '1 day ago',  type: 'dept'    },
  { text: 'System settings updated',                   time: '2 days ago', type: 'settings'},
];

// ── Colour helpers ────────────────────────────────────────────────────────────

const colorMap: Record<string, string> = {
  blue:   'bg-blue-50   text-blue-600   border-blue-100',
  emerald:'bg-emerald-50 text-emerald-600 border-emerald-100',
  violet: 'bg-violet-50  text-violet-600  border-violet-100',
  amber:  'bg-amber-50   text-amber-600   border-amber-100',
};

const statusStyle = (s: string) => {
  switch (s) {
    case 'Confirmed':  return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case 'Pending':    return 'bg-amber-50   text-amber-700   border border-amber-100';
    case 'Cancelled':  return 'bg-red-50     text-red-600     border border-red-100';
    case 'Active':     return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case 'On Leave':   return 'bg-orange-50  text-orange-600  border border-orange-100';
    default:           return 'bg-slate-100  text-slate-600';
  }
};

// ── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ user, onLogout, collapsed, onToggle }: {
  user: AuthUser;
  onLogout: () => void;
  collapsed: boolean;
  onToggle: () => void;
}) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
    }`;

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-white border-r border-slate-100 z-40 flex flex-col transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-100">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <img src={icon} alt="MediCare" className="h-8 w-auto" />
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md">Admin</span>
          </Link>
        )}
        <button
          onClick={onToggle}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all ml-auto"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={linkClass}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="border-t border-slate-100 p-3">
        <div className={`flex items-center gap-3 px-2 py-2 mb-1 ${collapsed ? 'justify-center' : ''}`}>
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 shadow">
            A
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
              <p className="text-xs text-indigo-500 font-medium">Administrator</p>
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

// ── Dashboard overview content ────────────────────────────────────────────────

function DashboardHome() {
  return (
    <div className="space-y-8">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map(({ label, value, delta, up, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <span className={`w-11 h-11 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
                <Icon size={20} />
              </span>
              <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'
              }`}>
                {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {delta}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Appointments table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CalendarCheck size={18} className="text-indigo-600" />
              <h2 className="text-sm font-semibold text-slate-800">Today's Appointments</h2>
            </div>
            <Link to="/admin/appointments" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ChevronRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Patient</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Doctor</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Time</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {RECENT_APPOINTMENTS.map((a, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {a.patient[0]}
                        </div>
                        <span className="font-medium text-slate-700">{a.patient}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-slate-700">{a.doctor}</p>
                      <p className="text-xs text-slate-400">{a.dept}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1 text-slate-500 text-xs">
                        <Clock size={11} /> {a.time}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusStyle(a.status)}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
            <Activity size={18} className="text-violet-500" />
            <h2 className="text-sm font-semibold text-slate-800">Activity Feed</h2>
          </div>
          <div className="px-6 py-4 space-y-4">
            {ACTIVITY_FEED.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Doctors table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Stethoscope size={18} className="text-emerald-600" />
            <h2 className="text-sm font-semibold text-slate-800">Active Doctors</h2>
          </div>
          <Link to="/admin/doctors" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            Manage <ChevronRight size={13} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Name</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Department</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Patients</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Rating</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {RECENT_DOCTORS.map((d, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {d.name.split(' ')[1][0]}
                      </div>
                      <span className="font-medium text-slate-700">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-slate-500">{d.dept}</td>
                  <td className="px-6 py-3.5 text-slate-500">{d.patients}</td>
                  <td className="px-6 py-3.5">
                    <span className="flex items-center gap-1 text-amber-500 font-semibold">
                      <Star size={13} fill="currentColor" /> {d.rating}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusStyle(d.status)}`}>
                      {d.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <button className="text-slate-300 hover:text-slate-500 transition-colors">
                      <MoreVertical size={16} />
                    </button>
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

// ── Placeholder for sub-pages ─────────────────────────────────────────────────

function ComingSoon({ title, icon: Icon }: { title: string; icon: React.ElementType }) {
  return (
    <div className="flex flex-col items-center justify-center h-80 bg-white rounded-2xl border border-slate-100 shadow-sm text-center px-6">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
        <Icon size={28} className="text-indigo-500" />
      </div>
      <h2 className="text-lg font-bold text-slate-800 mb-1">{title}</h2>
      <p className="text-sm text-slate-400">This section is coming soon.</p>
    </div>
  );
}

// ── Sub-route renderer ────────────────────────────────────────────────────────

function AdminContent() {
  const location = useLocation();
  const path = location.pathname;

  if (path === '/admin' || path === '/admin/') return <DashboardHome />;
  if (path.startsWith('/admin/doctors'))      return <DoctorsManagement />;
  if (path.startsWith('/admin/patients'))     return <PatientsManagement />;
  if (path.startsWith('/admin/departments'))  return <ComingSoon title="Departments Management"  icon={Building2}     />;
  if (path.startsWith('/admin/appointments')) return <ComingSoon title="Appointments Management" icon={CalendarCheck} />;
  if (path.startsWith('/admin/billing'))      return <ComingSoon title="Billing & Invoices"      icon={CreditCard}    />;
  if (path.startsWith('/admin/analytics'))    return <ComingSoon title="Analytics & Reports"     icon={BarChart3}     />;
  if (path.startsWith('/admin/settings'))     return <ComingSoon title="System Settings"         icon={Settings}      />;
  return <DashboardHome />;
}

// ── Page title helper ─────────────────────────────────────────────────────────

function usePageTitle() {
  const location = useLocation();
  const found = NAV_ITEMS.find(n =>
    n.end ? location.pathname === n.path : location.pathname.startsWith(n.path)
  );
  return found?.label ?? 'Dashboard';
}

// ── Root export ───────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const pageTitle = usePageTitle();

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored || stored.role !== 'admin') {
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
          <div className="flex-1 bg-black/40" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}

      {/* Main */}
      <main
        className="transition-all duration-300 min-h-screen"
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
              <h1 className="text-lg font-bold text-slate-800">{pageTitle}</h1>
              <p className="text-xs text-slate-400">Admin Control Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-400 text-sm">
              <Search size={14} />
              <span className="text-xs">Search…</span>
            </div>

            {/* Notifications */}
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition-all" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Admin avatar */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                A
              </span>
              <span className="text-sm font-medium text-slate-700 hidden sm:block">Admin</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6 max-w-7xl mx-auto">
          <AdminContent />
        </div>
      </main>
    </div>
  );
}
