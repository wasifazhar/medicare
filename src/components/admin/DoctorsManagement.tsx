import { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  Power,
  Star,
  Users,
  DollarSign,
  Stethoscope,
  AlertCircle,
  X,
  Building2,
} from 'lucide-react';
import { doctorApi, type Doctor } from '../../lib/doctorApi';
import { DEPARTMENTS, SPECIALIZATIONS, DAYS } from './constants';
import DoctorFormModal from './DoctorFormModal';
import DoctorProfileView from './DoctorProfileView';

type Filters = {
  search: string;
  specialization: string;
  department: string;
  availableDay: string;
  isActive: string;
};

const defaultFilters: Filters = {
  search: '',
  specialization: '',
  department: '',
  availableDay: '',
  isActive: '',
};

export default function DoctorsManagement() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editDoctor, setEditDoctor] = useState<Doctor | null>(null);
  const [profileDoctor, setProfileDoctor] = useState<Doctor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);
  const [deptTarget, setDeptTarget] = useState<Doctor | null>(null);
  const [newDept, setNewDept] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params: Record<string, string> = {};
      if (filters.search) params.search = filters.search;
      if (filters.specialization) params.specialization = filters.specialization;
      if (filters.department) params.department = filters.department;
      if (filters.availableDay) params.availableDay = filters.availableDay;
      if (filters.isActive) params.isActive = filters.isActive;
      const res = await doctorApi.getAll(params);
      setDoctors(res.doctors);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadDoctors, 300);
    return () => clearTimeout(timer);
  }, [loadDoctors]);

  const handleSave = async (data: Partial<Doctor>) => {
    if (editDoctor) {
      await doctorApi.update(editDoctor._id, data);
    } else {
      await doctorApi.create(data);
    }
    await loadDoctors();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(deleteTarget._id);
    try {
      await doctorApi.delete(deleteTarget._id);
      setDeleteTarget(null);
      await loadDoctors();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete doctor');
    } finally {
      setActionLoading(null);
    }
  };

  const handleToggle = async (doctor: Doctor) => {
    setActionLoading(doctor._id);
    try {
      await doctorApi.toggle(doctor._id);
      await loadDoctors();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle status');
    } finally {
      setActionLoading(null);
    }
  };

  const handleAssignDept = async () => {
    if (!deptTarget || !newDept) return;
    setActionLoading(deptTarget._id);
    try {
      await doctorApi.assignDept(deptTarget._id, newDept);
      setDeptTarget(null);
      setNewDept('');
      await loadDoctors();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to assign department');
    } finally {
      setActionLoading(null);
    }
  };

  const openProfile = async (doctor: Doctor) => {
    try {
      const res = await doctorApi.getById(doctor._id);
      setProfileDoctor(res.doctor);
    } catch {
      setProfileDoctor(doctor);
    }
  };

  const activeCount = doctors.filter(d => d.isActive).length;
  const totalPatients = doctors.reduce((sum, d) => sum + (d.patientCount ?? 0), 0);
  const totalEarnings = doctors.reduce((sum, d) => sum + (d.totalEarnings ?? 0), 0);

  const statColorMap: Record<string, string> = {
    emerald: 'text-emerald-500',
    indigo: 'text-indigo-500',
    blue: 'text-blue-500',
    amber: 'text-amber-500',
    violet: 'text-violet-500',
  };

  const selectClass =
    'px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30';

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Doctors', value: doctors.length, icon: Stethoscope, color: 'emerald' },
          { label: 'Active Doctors', value: activeCount, icon: Power, color: 'indigo' },
          { label: 'Total Patients', value: totalPatients, icon: Users, color: 'blue' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <Icon size={20} className={`${statColorMap[color]} mb-2`} />
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-1 gap-2 w-full sm:max-w-md">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search doctors…"
                value={filters.search}
                onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>
            <button
              onClick={() => setShowFilters(f => !f)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
                showFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Filter size={15} /> Filters
            </button>
          </div>
          <button
            onClick={() => { setEditDoctor(null); setFormOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm"
          >
            <Plus size={16} /> Add Doctor
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Specialization</label>
              <select className={selectClass + ' w-full'} value={filters.specialization} onChange={e => setFilters(f => ({ ...f, specialization: e.target.value }))}>
                <option value="">All specializations</option>
                {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Department</label>
              <select className={selectClass + ' w-full'} value={filters.department} onChange={e => setFilters(f => ({ ...f, department: e.target.value }))}>
                <option value="">All departments</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Available on</label>
              <select className={selectClass + ' w-full'} value={filters.availableDay} onChange={e => setFilters(f => ({ ...f, availableDay: e.target.value }))}>
                <option value="">Any day</option>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Status</label>
              <select className={selectClass + ' w-full'} value={filters.isActive} onChange={e => setFilters(f => ({ ...f, isActive: e.target.value }))}>
                <option value="">All statuses</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <button
                onClick={() => setFilters(defaultFilters)}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          <AlertCircle size={16} /> {error}
          <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600"><X size={16} /></button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">
            All Doctors {loading ? '' : `(${doctors.length})`}
          </h2>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <DollarSign size={12} /> Total earnings: ${totalEarnings.toLocaleString()}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48 text-slate-400 text-sm">Loading doctors…</div>
        ) : doctors.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center px-6">
            <Stethoscope size={32} className="text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">No doctors found</p>
            <p className="text-xs text-slate-400 mt-1">Add a doctor or adjust your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Doctor</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Specialization</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Department</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Patients</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Earnings</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Rating</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {doctors.map(doctor => (
                  <tr key={doctor._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 overflow-hidden flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {doctor.photo ? (
                            <img src={doctor.photo} alt="" className="w-full h-full object-cover" />
                          ) : (
                            doctor.name[0]
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-700">{doctor.name}</p>
                          <p className="text-xs text-slate-400">{doctor.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{doctor.specialization}</td>
                    <td className="px-4 py-3.5">
                      {doctor.department ? (
                        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
                          {doctor.department}
                        </span>
                      ) : (
                        <button
                          onClick={() => { setDeptTarget(doctor); setNewDept(''); }}
                          className="text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1"
                        >
                          <Building2 size={12} /> Assign
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{doctor.patientCount ?? 0}</td>
                    <td className="px-4 py-3.5 text-slate-600">${(doctor.totalEarnings ?? 0).toLocaleString()}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1 text-amber-500 font-semibold">
                        <Star size={13} fill="currentColor" /> {doctor.avgRating ?? 0}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                        doctor.isActive
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}>
                        {doctor.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openProfile(doctor)}
                          title="View profile"
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          onClick={() => { setEditDoctor(doctor); setFormOpen(true); }}
                          title="Edit"
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => handleToggle(doctor)}
                          disabled={actionLoading === doctor._id}
                          title={doctor.isActive ? 'Deactivate' : 'Activate'}
                          className={`w-8 h-8 flex items-center justify-center rounded-lg ${
                            doctor.isActive
                              ? 'text-slate-400 hover:bg-orange-50 hover:text-orange-600'
                              : 'text-slate-400 hover:bg-emerald-50 hover:text-emerald-600'
                          }`}
                        >
                          <Power size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(doctor)}
                          title="Delete"
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <DoctorFormModal
        open={formOpen}
        doctor={editDoctor}
        onClose={() => { setFormOpen(false); setEditDoctor(null); }}
        onSave={handleSave}
      />

      {profileDoctor && (
        <DoctorProfileView
          doctor={profileDoctor}
          onClose={() => setProfileDoctor(null)}
          onEdit={() => {
            setEditDoctor(profileDoctor);
            setProfileDoctor(null);
            setFormOpen(true);
          }}
        />
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Delete Doctor</h3>
            <p className="text-sm text-slate-500 mb-5">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={actionLoading === deleteTarget._id}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-red-600 text-white hover:bg-red-700 disabled:opacity-60"
              >
                {actionLoading === deleteTarget._id ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deptTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeptTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Assign Department</h3>
            <p className="text-sm text-slate-500 mb-4">Assign a department to <strong>{deptTarget.name}</strong></p>
            <select
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              value={newDept}
              onChange={e => setNewDept(e.target.value)}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeptTarget(null)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
                Cancel
              </button>
              <button
                onClick={handleAssignDept}
                disabled={!newDept || actionLoading === deptTarget._id}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
