import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AppointmentCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <Phone size={12} /> Available 24/7
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">Need Medical Assistance?</h2>
        <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">Book an appointment with our specialists today. Same-day appointments available for urgent cases.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm">
            Book Appointment Now
          </Link>
          <a href="tel:+1800MEDICARE" className="px-8 py-4 bg-white/20 text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/30 transition-all text-sm inline-flex items-center gap-2">
            <Phone size={16} /> Call +1-800-MEDICARE
          </a>
        </div>
      </div>
    </section>
  );
}
