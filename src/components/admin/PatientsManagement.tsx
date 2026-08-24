import { useState, useEffect, useCallback } from 'react';
import {
  Plus, Search, Filter, Eye, Pencil, Trash2, Users, AlertCircle, X, Droplets,
} from 'lucide-react';
import { patientApi, type Patient } from '../../lib/patientApi';
import { GENDERS, BLOOD_GROUPS, AGE_RANGES } from './constants';
import PatientFormModal from './PatientFormModal';
import PatientProfileView from './PatientProfileView';

type Filters = {
  search: string;
  gender: string;
  bloodGroup: string;
  ageRange: string;
};

const defaultFilters: Filters = {
  search: '',
  gender: '',
  bloodGroup: '',
  ageRange: '',
};

export default function PatientsManagement() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [editPatient, setEditPatient] = useState<Patient | null>(null);
  const [profilePatient, setProfilePatient] = useState<Patient | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadPatients = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params: Record<string, string> = {};
      if (filters.search) params.search = filters.search;
      if (filters.gender) params.gender = filters.gender;
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup;
      if (filters.ageRange) {
        const range = AGE_RANGES.find(r => r.label === filters.ageRange);
        if (range?.minAge) params.minAge = range.minAge;
        if (range?.maxAge) params.maxAge = range.maxAge;
      }
      const res = await patientApi.getAll(params);
      setPatients(res.patients);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load patients');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadPatients, 300);
    return () => clearTimeout(timer);
  }, [loadPatients]);

  const handleSave = async (data: Partial<Patient>) => {
    if (editPatient) {
      await patientApi.update(editPatient._id, data);
    } else {
      await patientApi.create(data);
    }
    await loadPatients();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(deleteTarget._id);
    try {
      await patientApi.delete(deleteTarget._id);
      setDeleteTarget(null);
      await loadPatients();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete patient');
    } finally {
      setActionLoading(null);
    }
  };

  const openProfile = async (patient: Patient) => {
    try {
      const res = await patientApi.getById(patient._id);
      setProfilePatient(res.patient);
    } catch {
      setProfilePatient(patient);
    }
  };

  const selectClass =
    'px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Patients', value: patients.length, icon: Users, color: 'text-blue-500' },
          { label: 'With Allergies', value: patients.filter(p => (p.allergies?.length ?? 0) > 0).length, icon: AlertCircle, color: 'text-amber-500' },
          { label: 'Chronic Cases', value: patients.filter(p => (p.chronicDiseases?.length ?? 0) > 0).length, icon: Droplets, color: 'text-violet-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <Icon size={20} className={`${color} mb-2`} />
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex flex-1 gap-2 w-full sm:max-w-md">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search patients…"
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
            onClick={() => { setEditPatient(null); setFormOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm"
          >
            <Plus size={16} /> Add Patient
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Gender</label>
              <select className={selectClass + ' w-full'} value={filters.gender} onChange={e => setFilters(f => ({ ...f, gender: e.target.value }))}>
                <option value="">All genders</option>
                {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Blood Group</label>
              <select className={selectClass + ' w-full'} value={filters.bloodGroup} onChange={e => setFilters(f => ({ ...f, bloodGroup: e.target.value }))}>
                <option value="">All blood groups</option>
                {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Age Range</label>
              <select className={selectClass + ' w-full'} value={filters.ageRange} onChange={e => setFilters(f => ({ ...f, ageRange: e.target.value }))}>
                {AGE_RANGES.map(r => <option key={r.label} value={r.label === 'All ages' ? '' : r.label}>{r.label}</option>)}
              </select>
            </div>
            <div className="sm:col-span-3">
              <button onClick={() => setFilters(defaultFilters)} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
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

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">
            All Patients {loading ? '' : `(${patients.length})`}
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48 text-slate-400 text-sm">Loading patients…</div>
        ) : patients.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center px-6">
            <Users size={32} className="text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">No patients found</p>
            <p className="text-xs text-slate-400 mt-1">Add a patient or adjust your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Patient</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Age</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Gender</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Blood</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Allergies</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Insurance</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {patients.map(patient => (
                  <tr key={patient._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {patient.photo ? (
                            <img src={patient.photo} alt="" className="w-full h-full object-cover" />
                          ) : (
                            patient.name[0]
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-700">{patient.name}</p>
                          <p className="text-xs text-slate-400">{patient.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{patient.age ?? '—'}</td>
                    <td className="px-4 py-3.5 text-slate-600">{patient.gender ?? '—'}</td>
                    <td className="px-4 py-3.5">
                      {patient.bloodGroup ? (
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-600">{patient.bloodGroup}</span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {(patient.allergies?.length ?? 0) > 0 ? patient.allergies!.join(', ') : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{patient.insurance?.provider ?? '—'}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openProfile(patient)} title="View profile" className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-indigo-600">
                          <Eye size={15} />
                        </button>
                        <button onClick={() => { setEditPatient(patient); setFormOpen(true); }} title="Edit" className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => setDeleteTarget(patient)} title="Delete" className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600">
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

      <PatientFormModal
        open={formOpen}
        patient={editPatient}
        onClose={() => { setFormOpen(false); setEditPatient(null); }}
        onSave={handleSave}
      />

      {profilePatient && (
        <PatientProfileView
          patient={profilePatient}
          onClose={() => setProfilePatient(null)}
          onEdit={() => {
            setEditPatient(profilePatient);
            setProfilePatient(null);
            setFormOpen(true);
          }}
        />
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Delete Patient</h3>
            <p className="text-sm text-slate-500 mb-5">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">Cancel</button>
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
    </div>
  );
}
