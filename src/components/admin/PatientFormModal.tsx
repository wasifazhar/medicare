import { useState, useEffect, useRef } from 'react';
import { X, Upload } from 'lucide-react';
import type { Patient } from '../../lib/patientApi';
import { GENDERS, BLOOD_GROUPS } from './constants';

type FormData = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  address: string;
  photo: string;
  bloodGroup: string;
  medicalHistory: string;
  allergies: string;
  chronicDiseases: string;
  insuranceProvider: string;
  insurancePolicy: string;
  insuranceGroup: string;
  insuranceValidUntil: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
};

function toFormData(patient?: Patient | null): FormData {
  if (!patient) {
    return {
      name: '',
      email: '',
      phone: '',
      gender: '',
      dob: '',
      address: '',
      photo: '',
      bloodGroup: '',
      medicalHistory: '',
      allergies: '',
      chronicDiseases: '',
      insuranceProvider: '',
      insurancePolicy: '',
      insuranceGroup: '',
      insuranceValidUntil: '',
      emergencyName: '',
      emergencyPhone: '',
      emergencyRelationship: '',
    };
  }
  return {
    name: patient.name,
    email: patient.email,
    phone: patient.phone ?? '',
    gender: patient.gender ?? '',
    dob: patient.dob ? patient.dob.slice(0, 10) : '',
    address: patient.address ?? '',
    photo: patient.photo ?? '',
    bloodGroup: patient.bloodGroup ?? '',
    medicalHistory: (patient.medicalHistory ?? []).join(', '),
    allergies: (patient.allergies ?? []).join(', '),
    chronicDiseases: (patient.chronicDiseases ?? []).join(', '),
    insuranceProvider: patient.insurance?.provider ?? '',
    insurancePolicy: patient.insurance?.policyNumber ?? '',
    insuranceGroup: patient.insurance?.groupNumber ?? '',
    insuranceValidUntil: patient.insurance?.validUntil ? patient.insurance.validUntil.slice(0, 10) : '',
    emergencyName: patient.emergencyContact?.name ?? '',
    emergencyPhone: patient.emergencyContact?.phone ?? '',
    emergencyRelationship: patient.emergencyContact?.relationship ?? '',
  };
}

function splitList(value: string) {
  return value.split(',').map(s => s.trim()).filter(Boolean);
}

type Props = {
  open: boolean;
  patient?: Patient | null;
  onClose: () => void;
  onSave: (data: Partial<Patient>) => Promise<void>;
};

export default function PatientFormModal({ open, patient, onClose, onSave }: Props) {
  const [form, setForm] = useState<FormData>(() => toFormData(patient));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setForm(toFormData(patient));
      setError('');
    }
  }, [open, patient]);

  if (!open) return null;

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handlePhoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => set('photo', reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.');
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
        bloodGroup: form.bloodGroup || undefined,
        medicalHistory: splitList(form.medicalHistory),
        allergies: splitList(form.allergies),
        chronicDiseases: splitList(form.chronicDiseases),
        insurance: {
          provider: form.insuranceProvider.trim() || undefined,
          policyNumber: form.insurancePolicy.trim() || undefined,
          groupNumber: form.insuranceGroup.trim() || undefined,
          validUntil: form.insuranceValidUntil || undefined,
        },
        emergencyContact: {
          name: form.emergencyName.trim() || undefined,
          phone: form.emergencyPhone.trim() || undefined,
          relationship: form.emergencyRelationship.trim() || undefined,
        },
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save patient');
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
          <h2 className="text-lg font-bold text-slate-800">{patient ? 'Edit Patient' : 'Add Patient'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</div>
          )}

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Profile Photo</h3>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                {form.photo ? (
                  <img src={form.photo} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-slate-400">{form.name ? form.name[0].toUpperCase() : '?'}</span>
                )}
              </div>
              <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">
                <Upload size={16} /> Upload Photo
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handlePhoto(e.target.files[0])} />
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Personal Details</h3>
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
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Blood Group</label>
                <select className={inputClass} value={form.bloodGroup} onChange={e => set('bloodGroup', e.target.value)}>
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Address</label>
                <input className={inputClass} value={form.address} onChange={e => set('address', e.target.value)} />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Medical Records</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Medical History (comma-separated)</label>
                <input className={inputClass} placeholder="Appendectomy 2018, Fractured arm 2020" value={form.medicalHistory} onChange={e => set('medicalHistory', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Allergies (comma-separated)</label>
                <input className={inputClass} placeholder="Penicillin, Peanuts" value={form.allergies} onChange={e => set('allergies', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Chronic Diseases (comma-separated)</label>
                <input className={inputClass} placeholder="Hypertension, Asthma" value={form.chronicDiseases} onChange={e => set('chronicDiseases', e.target.value)} />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Insurance Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Provider</label>
                <input className={inputClass} value={form.insuranceProvider} onChange={e => set('insuranceProvider', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Policy Number</label>
                <input className={inputClass} value={form.insurancePolicy} onChange={e => set('insurancePolicy', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Group Number</label>
                <input className={inputClass} value={form.insuranceGroup} onChange={e => set('insuranceGroup', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Valid Until</label>
                <input type="date" className={inputClass} value={form.insuranceValidUntil} onChange={e => set('insuranceValidUntil', e.target.value)} />
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Emergency Contact</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
                <input className={inputClass} value={form.emergencyName} onChange={e => set('emergencyName', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input className={inputClass} value={form.emergencyPhone} onChange={e => set('emergencyPhone', e.target.value)} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Relationship</label>
                <input className={inputClass} placeholder="Spouse, Parent" value={form.emergencyRelationship} onChange={e => set('emergencyRelationship', e.target.value)} />
              </div>
            </div>
          </section>
        </form>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60">
            {saving ? 'Saving…' : patient ? 'Update Patient' : 'Add Patient'}
          </button>
        </div>
      </div>
    </div>
  );
}
