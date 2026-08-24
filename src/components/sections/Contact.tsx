import { ArrowRight, Phone, Mail, AlertCircle, MapPin } from 'lucide-react';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Address', value: '123 Healthcare Avenue, Medical District, New York, NY 10001', color: 'blue' },
  { icon: Phone, label: 'Phone', value: '+1 (800) MEDICARE', color: 'emerald' },
  { icon: Mail, label: 'Email', value: 'info@medicare-hospital.com', color: 'violet' },
  { icon: AlertCircle, label: 'Emergency', value: '+1 (800) 911-HELP', color: 'red' },
] as const;

const CONTACT_COLOR: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  violet: 'bg-violet-100 text-violet-600',
  red: 'bg-red-100 text-red-500',
};

export default function Contact() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">Contact Us</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Find & Reach Us</h2>
          <p className="text-gray-500 max-w-xl mx-auto">We're here whenever you need us.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 space-y-6">
            {CONTACT_INFO.map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${CONTACT_COLOR[color]}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
                  <p className={`font-semibold ${color === 'red' ? 'text-red-500' : 'text-gray-900'}`}>{value}</p>
                </div>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Opening Hours</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Monday – Friday</span><span className="font-semibold text-gray-900">8:00 AM – 8:00 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Saturday</span><span className="font-semibold text-gray-900">9:00 AM – 5:00 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Emergency</span><span className="font-semibold text-emerald-600">24 / 7</span></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl overflow-hidden shadow-sm border border-blue-200 min-h-80 flex flex-col items-center justify-center gap-4 relative">
            <div className="relative text-center px-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-blue-600" size={28} />
              </div>
              <p className="font-bold text-blue-900 mb-1">MediCare Hospital</p>
              <p className="text-sm text-blue-700 mb-5">123 Healthcare Avenue, New York</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors">
                Open in Google Maps <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
