import { X, Star, Users, DollarSign, Calendar, Clock, Award, Briefcase, MapPin, Mail, Phone } from 'lucide-react';
import type { Doctor } from '../../lib/doctorApi';

type Props = {
  doctor: Doctor;
  onClose: () => void;
  onEdit: () => void;
};

const statColorMap: Record<string, string> = {
  blue: 'text-blue-500',
  emerald: 'text-emerald-500',
  amber: 'text-amber-500',
  violet: 'text-violet-500',
};

function formatDate(d?: string) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(n?: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n ?? 0);
}

const apptStatusStyle = (s?: string) => {
  switch (s) {
    case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    case 'Scheduled': return 'bg-blue-50 text-blue-700 border-blue-100';
    case 'Cancelled': return 'bg-red-50 text-red-600 border-red-100';
    case 'No-show': return 'bg-orange-50 text-orange-600 border-orange-100';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function DoctorProfileView({ doctor, onClose, onEdit }: Props) {
  const appointments = doctor.appointmentHistory ?? [];
  const reviews = doctor.reviews ?? [];
  const completedAppts = appointments.filter(a => a.status === 'Completed').length;
  const availableDays = (doctor.availability ?? []).filter(a => a.isAvailable).map(a => a.day);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 overflow-hidden flex items-center justify-center text-white text-xl font-bold shadow">
              {doctor.photo ? (
                <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
              ) : (
                doctor.name[0]
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">{doctor.name}</h2>
              <p className="text-sm text-slate-500">{doctor.specialization}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                  doctor.isActive
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : 'bg-slate-100 text-slate-500 border-slate-200'
                }`}>
                  {doctor.isActive ? 'Active' : 'Inactive'}
                </span>
                {doctor.department && (
                  <span className="text-xs text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full font-medium">
                    {doctor.department}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onEdit} className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700">
              Edit
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
          {/* Performance stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Patients', value: doctor.patientCount ?? 0, icon: Users, color: 'blue' },
              { label: 'Earnings', value: formatCurrency(doctor.totalEarnings), icon: DollarSign, color: 'emerald' },
              { label: 'Avg Rating', value: doctor.avgRating ?? 0, icon: Star, color: 'amber' },
              { label: 'Appointments', value: appointments.length, icon: Calendar, color: 'violet' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <Icon size={18} className={`mb-2 ${statColorMap[color]}`} />
                <p className="text-lg font-bold text-slate-800">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          {/* Personal info */}
          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <Mail size={14} className="text-slate-400" /> {doctor.email}
              </div>
              {doctor.phone && (
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone size={14} className="text-slate-400" /> {doctor.phone}
                </div>
              )}
              {doctor.gender && <div className="text-slate-600">Gender: {doctor.gender}</div>}
              {doctor.dob && <div className="text-slate-600">DOB: {formatDate(doctor.dob)}</div>}
              {doctor.address && (
                <div className="flex items-start gap-2 text-slate-600 sm:col-span-2">
                  <MapPin size={14} className="text-slate-400 mt-0.5" /> {doctor.address}
                </div>
              )}
            </div>
          </section>

          {/* Qualifications & experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Award size={16} className="text-indigo-500" /> Qualifications
              </h3>
              {(doctor.qualifications?.length ?? 0) > 0 ? (
                <ul className="space-y-1">
                  {doctor.qualifications!.map((q, i) => (
                    <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> {q}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-400">No qualifications listed</p>
              )}
            </section>

            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Briefcase size={16} className="text-emerald-500" /> Experience & Certifications
              </h3>
              <p className="text-sm text-slate-600 mb-2">{doctor.experience ?? 0} years of experience</p>
              {(doctor.certifications?.length ?? 0) > 0 ? (
                <ul className="space-y-1">
                  {doctor.certifications!.map((c, i) => (
                    <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {c}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-400">No certifications listed</p>
              )}
            </section>
          </div>

          {doctor.bio && (
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-2">About</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{doctor.bio}</p>
            </section>
          )}

          {/* Availability */}
          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Clock size={16} className="text-violet-500" /> Availability Schedule
            </h3>
            {(doctor.availability?.length ?? 0) > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {doctor.availability!.map((slot, i) => (
                  <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm ${
                    slot.isAvailable ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-400'
                  }`}>
                    <span className="font-medium">{slot.day}</span>
                    <span>{slot.startTime} – {slot.endTime}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No schedule set</p>
            )}
            {availableDays.length > 0 && (
              <p className="text-xs text-slate-500 mt-2">Available on: {availableDays.join(', ')}</p>
            )}
          </section>

          {/* Performance statistics */}
          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Performance Statistics</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-slate-800">{doctor.patientCount ?? 0}</p>
                <p className="text-xs text-slate-500">Total Patients</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{completedAppts}</p>
                <p className="text-xs text-slate-500">Completed Visits</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-500 flex items-center justify-center gap-1">
                  <Star size={16} fill="currentColor" /> {doctor.avgRating ?? 0}
                </p>
                <p className="text-xs text-slate-500">Avg Rating ({reviews.length} reviews)</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">{formatCurrency(doctor.totalEarnings)}</p>
                <p className="text-xs text-slate-500">Total Earnings</p>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Reviews</h3>
            {reviews.length > 0 ? (
              <div className="space-y-3">
                {reviews.map((r, i) => (
                  <div key={r._id ?? i} className="border border-slate-100 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{r.patientName}</span>
                      <span className="flex items-center gap-0.5 text-amber-500 text-sm font-semibold">
                        <Star size={13} fill="currentColor" /> {r.rating}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{r.comment}</p>
                    {r.date && <p className="text-xs text-slate-400 mt-1">{formatDate(r.date)}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No reviews yet</p>
            )}
          </section>

          {/* Appointment history */}
          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Appointment History</h3>
            {appointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Patient</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Date</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Time</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Status</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {appointments.map((a, i) => (
                      <tr key={a._id ?? i}>
                        <td className="py-2.5 font-medium text-slate-700">{a.patientName}</td>
                        <td className="py-2.5 text-slate-500">{formatDate(a.date)}</td>
                        <td className="py-2.5 text-slate-500">{a.time ?? '—'}</td>
                        <td className="py-2.5">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${apptStatusStyle(a.status)}`}>
                            {a.status ?? '—'}
                          </span>
                        </td>
                        <td className="py-2.5 text-slate-500">{formatCurrency(a.fee)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-400">No appointment history recorded</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
