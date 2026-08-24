import {
  X, Mail, Phone, MapPin, Droplets, Heart, AlertTriangle, Shield,
  Calendar, Pill, FileText, CreditCard, Receipt, User,
} from 'lucide-react';
import type { Patient } from '../../lib/patientApi';

type Props = {
  patient: Patient;
  onClose: () => void;
  onEdit: () => void;
};

function formatDate(d?: string) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(n?: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n ?? 0);
}

const statusStyle = (s?: string) => {
  switch (s) {
    case 'Paid':
    case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    case 'Pending':
    case 'Scheduled': return 'bg-amber-50 text-amber-700 border-amber-100';
    case 'Overdue':
    case 'Cancelled':
    case 'No-show': return 'bg-red-50 text-red-600 border-red-100';
    default: return 'bg-slate-100 text-slate-600';
  }
};

function TagList({ items, emptyText, color }: { items?: string[]; emptyText: string; color: string }) {
  if (!items?.length) return <p className="text-sm text-slate-400">{emptyText}</p>;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={i} className={`text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>{item}</span>
      ))}
    </div>
  );
}

export default function PatientProfileView({ patient, onClose, onEdit }: Props) {
  const appointments = patient.appointmentHistory ?? [];
  const prescriptions = patient.prescriptions ?? [];
  const reports = patient.reports ?? [];
  const bills = patient.bills ?? [];
  const payments = patient.paymentHistory ?? [];
  const totalBilled = bills.reduce((s, b) => s + (b.amount ?? 0), 0);
  const totalPaid = payments.reduce((s, p) => s + (p.amount ?? 0), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden flex items-center justify-center text-white text-xl font-bold shadow">
              {patient.photo ? (
                <img src={patient.photo} alt={patient.name} className="w-full h-full object-cover" />
              ) : (
                patient.name[0]
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">{patient.name}</h2>
              <p className="text-sm text-slate-500">{patient.email}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {patient.bloodGroup && (
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                    {patient.bloodGroup}
                  </span>
                )}
                {patient.age != null && (
                  <span className="text-xs text-slate-500">{patient.age} years old</span>
                )}
                {patient.gender && (
                  <span className="text-xs text-slate-500">{patient.gender}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onEdit} className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700">Edit</button>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1"><X size={20} /></button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Appointments', value: appointments.length, icon: Calendar },
              { label: 'Prescriptions', value: prescriptions.length, icon: Pill },
              { label: 'Reports', value: reports.length, icon: FileText },
              { label: 'Total Paid', value: formatCurrency(totalPaid), icon: CreditCard },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <Icon size={18} className="text-indigo-500 mb-2" />
                <p className="text-lg font-bold text-slate-800">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">Personal Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-slate-600"><Mail size={14} className="text-slate-400" /> {patient.email}</div>
              {patient.phone && <div className="flex items-center gap-2 text-slate-600"><Phone size={14} className="text-slate-400" /> {patient.phone}</div>}
              {patient.dob && <div className="text-slate-600">DOB: {formatDate(patient.dob)}</div>}
              {patient.bloodGroup && <div className="flex items-center gap-2 text-slate-600"><Droplets size={14} className="text-red-400" /> Blood: {patient.bloodGroup}</div>}
              {patient.address && (
                <div className="flex items-start gap-2 text-slate-600 sm:col-span-2">
                  <MapPin size={14} className="text-slate-400 mt-0.5" /> {patient.address}
                </div>
              )}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Heart size={16} className="text-rose-500" /> Medical History
              </h3>
              <TagList items={patient.medicalHistory} emptyText="No medical history recorded" color="bg-rose-50 text-rose-700" />
            </section>
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <AlertTriangle size={16} className="text-amber-500" /> Allergies
              </h3>
              <TagList items={patient.allergies} emptyText="No known allergies" color="bg-amber-50 text-amber-700" />
            </section>
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Heart size={16} className="text-violet-500" /> Chronic Diseases
              </h3>
              <TagList items={patient.chronicDiseases} emptyText="No chronic diseases recorded" color="bg-violet-50 text-violet-700" />
            </section>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Shield size={16} className="text-blue-500" /> Insurance
              </h3>
              {patient.insurance?.provider ? (
                <div className="space-y-1 text-sm text-slate-600">
                  <p><span className="font-medium">Provider:</span> {patient.insurance.provider}</p>
                  {patient.insurance.policyNumber && <p><span className="font-medium">Policy:</span> {patient.insurance.policyNumber}</p>}
                  {patient.insurance.groupNumber && <p><span className="font-medium">Group:</span> {patient.insurance.groupNumber}</p>}
                  {patient.insurance.validUntil && <p><span className="font-medium">Valid until:</span> {formatDate(patient.insurance.validUntil)}</p>}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No insurance on file</p>
              )}
            </section>
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <User size={16} className="text-emerald-500" /> Emergency Contact
              </h3>
              {patient.emergencyContact?.name ? (
                <div className="space-y-1 text-sm text-slate-600">
                  <p className="font-medium">{patient.emergencyContact.name}</p>
                  {patient.emergencyContact.phone && <p>{patient.emergencyContact.phone}</p>}
                  {patient.emergencyContact.relationship && <p className="text-slate-400">{patient.emergencyContact.relationship}</p>}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No emergency contact listed</p>
              )}
            </section>
          </div>

          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Appointment History</h3>
            {appointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Doctor</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Department</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Date</th>
                      <th className="text-left py-2 text-xs font-semibold text-slate-400 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {appointments.map((a, i) => (
                      <tr key={a._id ?? i}>
                        <td className="py-2.5 font-medium text-slate-700">{a.doctorName ?? '—'}</td>
                        <td className="py-2.5 text-slate-500">{a.department ?? '—'}</td>
                        <td className="py-2.5 text-slate-500">{formatDate(a.date)} {a.time ?? ''}</td>
                        <td className="py-2.5">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusStyle(a.status)}`}>{a.status ?? '—'}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-400">No appointments recorded</p>
            )}
          </section>

          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Prescriptions</h3>
            {prescriptions.length > 0 ? (
              <div className="space-y-3">
                {prescriptions.map((p, i) => (
                  <div key={p._id ?? i} className="border border-slate-100 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{p.medication}</span>
                      <span className="text-xs text-slate-400">{formatDate(p.date)}</span>
                    </div>
                    <p className="text-sm text-slate-600">{p.dosage} · {p.duration}</p>
                    {p.prescribedBy && <p className="text-xs text-slate-400 mt-1">Prescribed by {p.prescribedBy}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No prescriptions on file</p>
            )}
          </section>

          <section className="bg-white rounded-xl border border-slate-100 p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-3">Reports</h3>
            {reports.length > 0 ? (
              <div className="space-y-3">
                {reports.map((r, i) => (
                  <div key={r._id ?? i} className="border border-slate-100 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{r.title}</span>
                      <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{r.type}</span>
                    </div>
                    <p className="text-sm text-slate-600">{r.findings}</p>
                    <p className="text-xs text-slate-400 mt-1">{formatDate(r.date)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">No reports on file</p>
            )}
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Receipt size={16} className="text-amber-500" /> Bills
                <span className="text-xs font-normal text-slate-400 ml-auto">Total: {formatCurrency(totalBilled)}</span>
              </h3>
              {bills.length > 0 ? (
                <div className="space-y-2">
                  {bills.map((b, i) => (
                    <div key={b._id ?? i} className="flex items-center justify-between text-sm py-2 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="font-medium text-slate-700">{b.invoiceNumber ?? 'Invoice'}</p>
                        <p className="text-xs text-slate-400">{formatDate(b.date)} · {b.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-700">{formatCurrency(b.amount)}</p>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusStyle(b.status)}`}>{b.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No bills on file</p>
              )}
            </section>

            <section className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <CreditCard size={16} className="text-emerald-500" /> Payment History
              </h3>
              {payments.length > 0 ? (
                <div className="space-y-2">
                  {payments.map((p, i) => (
                    <div key={p._id ?? i} className="flex items-center justify-between text-sm py-2 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="font-medium text-slate-700">{formatCurrency(p.amount)}</p>
                        <p className="text-xs text-slate-400">{formatDate(p.date)} · {p.method}</p>
                      </div>
                      {p.reference && <span className="text-xs text-slate-400">{p.reference}</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No payments recorded</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
