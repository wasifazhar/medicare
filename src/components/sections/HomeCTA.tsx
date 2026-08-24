import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

export default function HomeCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-10 lg:p-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to Take the Next Step?</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Whether you need a routine checkup or urgent care, our team is here for you. Book online in minutes or visit us today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm">
                Book Appointment <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all text-sm">
                Learn About Us
              </Link>
            </div>
          </div>
          <div className="bg-blue-700/50 p-10 lg:p-14 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="text-white" size={18} />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Opening Hours</p>
                <p className="text-blue-200 text-sm mt-1">Mon – Fri: 8:00 AM – 8:00 PM</p>
                <p className="text-blue-200 text-sm">Sat – Sun: 9:00 AM – 5:00 PM</p>
                <p className="text-emerald-300 text-xs font-semibold mt-1">Emergency: 24/7</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-white" size={18} />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Visit Us</p>
                <p className="text-blue-200 text-sm mt-1">123 Healthcare Avenue</p>
                <p className="text-blue-200 text-sm">Medical District, NY 10001</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
