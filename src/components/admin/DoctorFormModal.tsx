import { useState, useEffect, useRef } from 'react';
import { X, Upload, Plus, Trash2 } from 'lucide-react';
import type { Doctor, DoctorAvailability } from '../../lib/doctorApi';
import { DEPARTMENTS, SPECIALIZATIONS, DAYS, GENDERS } from './constants';

type FormData = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  address: string;
  photo: string;
  specialization: string;
  department: string;
  qualifications: string;
  experience: number;
  certifications: string;
  bio: string;
  isActive: boolean;
  availability: DoctorAvailability[];
};

const emptySlot = (): DoctorAvailability => ({
  day: 'Monday',
  startTime: '09:00',
  endTime: '17:00',
  isAvailable: true,
});

function toFormData(doctor?: Doctor | null): FormData {
  if (!doctor) {
    return {
      name: '',
      email: '',
      phone: '',
      gender: '',
      dob: '',
      address: '',
      photo: '',
      specialization: '',
      department: '',
      qualifications: '',
      experience: 0,
      certifications: '',
      bio: '',
      isActive: true,
      availability: [emptySlot()],
    };
  }
  return {
    name: doctor.name,
    email: doctor.email,
    phone: doctor.phone ?? '',
    gender: doctor.gender ?? '',
    dob: doctor.dob ? doctor.dob.slice(0, 10) : '',
    address: doctor.address ?? '',
    photo: doctor.photo ?? '',
    specialization: doctor.specialization,
    department: doctor.department ?? '',
    qualifications: (doctor.qualifications ?? []).join(', '),
    experience: doctor.experience ?? 0,
    certifications: (doctor.certifications ?? []).join(', '),
    bio: doctor.bio ?? '',
    isActive: doctor.isActive,
    availability: doctor.availability?.length ? doctor.availability : [emptySlot()],
  };
}

function splitList(value: string) {
  return value.split(',').map(s => s.trim()).filter(Boolean);
}

type Props = {
  open: boolean;
  doctor?: Doctor | null;
  onClose: () => void;
  onSave: (data: Partial<Doctor>) => Promise<void>;
};

export default function DoctorFormModal({ open, doctor, onClose, onSave }: Props) {
  const [form, setForm] = useState<FormData>(() => toFormData(doctor));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setForm(toFormData(doctor));
      setError('');
    }
  }, [open, doctor]);

  if (!open) return null;

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handlePhoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => set('photo', reader.result as string);
    reader.readAsDataURL(file);
  };

  const updateSlot = (index: number, patch: Partial<DoctorAvailability>) => {
    setForm(prev => ({
      ...prev,
      availability: prev.availability.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.specialization.trim()) {
      setError('Name, email, and specialization are required.');
      return;
    }
    setSaving(true);
    try {
      await onSave({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        gender: form.gender || undefined,
        dob: form.dob || undefined,
        address: form.address.trim() || undefined,
        photo: form.photo || undefined,
        specialization: form.specialization.trim(),
        department: form.department.trim() || undefined,
        qualifications: splitList(form.qualifications),
        experience: form.experience,
        certifications: splitList(form.certifications),
        bio: form.bio.trim() || undefined,
        isActive: form.isActive,
        availability: form.availability,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save doctor');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">
            {doctor ? 'Edit Doctor' : 'Add Doctor'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          {/* Photo */}
          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
              Profile Photo
            </h3>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                {form.photo ? (
                  <img src={form.photo} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-slate-400">
                    {form.name ? form.name[0].toUpperCase() : '?'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <Upload size={16} /> Upload Photo
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => e.target.files?.[0] && handlePhoto(e.target.files[0])}
              />
            </div>
          </section>

          {/* Personal */}
          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Full Name *</label>
                <input className={inputClass} value={form.name} onChange={e => set('name', e.target.value)} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email *</label>
                <input type="email" className={inputClass} value={form.email} onChange={e => set('email', e.target.value)} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input className={inputClass} value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Gender</label>
                <select className={inputClass} value={form.gender} onChange={e => set('gender', e.target.value)}>
                  <option value="">Select</option>
                  {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Date of Birth</label>
                <input type="date" className={inputClass} value={form.dob} onChange={e => set('dob', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Address</label>
                <input className={inputClass} value={form.address} onChange={e => set('address', e.target.value)} />
              </div>
            </div>
          </section>

          {/* Professional */}
          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
              Professional Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Specialization *</label>
                <input list="specializations" className={inputClass} value={form.specialization} onChange={e => set('specialization', e.target.value)} required />
                <datalist id="specializations">
                  {SPECIALIZATIONS.map(s => <option key={s} value={s} />)}
                </datalist>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Department</label>
                <select className={inputClass} value={form.department} onChange={e => set('department', e.target.value)}>
                  <option value="">Select department</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Experience (years)</label>
                <input type="number" min={0} className={inputClass} value={form.experience} onChange={e => set('experience', Number(e.target.value))} />
              </div>
              <div className="flex items-center gap-3 pt-5">
                <input type="checkbox" id="isActive" checked={form.isActive} onChange={e => set('isActive', e.target.checked)} className="rounded border-slate-300" />
                <label htmlFor="isActive" className="text-sm font-medium text-slate-700">Active</label>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Qualifications (comma-separated)</label>
                <input className={inputClass} placeholder="MBBS, MD Cardiology" value={form.qualifications} onChange={e => set('qualifications', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Certifications (comma-separated)</label>
                <input className={inputClass} placeholder="Board Certified, ACLS" value={form.certifications} onChange={e => set('certifications', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Bio</label>
                <textarea rows={3} className={inputClass} value={form.bio} onChange={e => set('bio', e.target.value)} />
              </div>
            </div>
          </section>

          {/* Availability */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Availability Schedule
              </h3>
              <button
                type="button"
                onClick={() => set('availability', [...form.availability, emptySlot()])}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                <Plus size={14} /> Add slot
              </button>
            </div>
            <div className="space-y-3">
              {form.availability.map((slot, i) => (
                <div key={i} className="grid grid-cols-2 sm:grid-cols-5 gap-2 items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <select className={inputClass} value={slot.day} onChange={e => updateSlot(i, { day: e.target.value })}>
                    {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <input type="time" className={inputClass} value={slot.startTime} onChange={e => updateSlot(i, { startTime: e.target.value })} />
                  <input type="time" className={inputClass} value={slot.endTime} onChange={e => updateSlot(i, { endTime: e.target.value })} />
                  <label className="flex items-center gap-2 text-xs text-slate-600">
                    <input type="checkbox" checked={slot.isAvailable} onChange={e => updateSlot(i, { isAvailable: e.target.checked })} />
                    Available
                  </label>
                  {form.availability.length > 1 && (
                    <button type="button" onClick={() => set('availability', form.availability.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600 justify-self-end">
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </form>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? 'Saving…' : doctor ? 'Update Doctor' : 'Add Doctor'}
          </button>
        </div>
      </div>
    </div>
  );
}
