import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Search, Star, Shield, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="animate-fade-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              Trusted by 20,000+ patients
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Your Health,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                Our Priority
              </span>
            </h1>
            <ul className="space-y-3 mb-8 text-gray-600">
              {[
                'Book appointments with experienced doctors in seconds.',
                'Access your digital medical records anytime, anywhere.',
                'Quality healthcare made simple and affordable.',
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-500 mt-0.5 shrink-0" size={18} />
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300 transition-all">
                Book Appointment <ArrowRight size={18} />
              </Link>
              <Link to="/doctors" className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50 transition-all">
                Find a Doctor
              </Link>
            </div>
            {/* Search */}
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl p-2 shadow-md max-w-md">
              <Search className="ml-2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search doctors, departments..."
                className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400 py-1"
                aria-label="Search doctors or departments"
              />
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors">
                Search
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="relative animate-fade-right">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://placehold.co/600x480/DBEAFE/2563EB?text=🏥+MediCare"
                alt="Doctors and patients at MediCare hospital"
                className="w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
            </div>

            {/* Floating cards */}
            <div className="animate-float absolute -left-6 top-1/4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Star className="text-blue-600" size={18} fill="#2563EB" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">150+</p>
                <p className="text-xs text-gray-500">Expert Doctors</p>
              </div>
            </div>

            <div className="animate-float-delayed absolute -right-4 top-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="text-emerald-500" size={18} />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">20K+</p>
                <p className="text-xs text-gray-500">Happy Patients</p>
              </div>
            </div>

            <div className="animate-float absolute -right-6 bottom-16 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Clock className="text-red-500" size={18} />
              </div>
              <div>
                <p className="text-base font-bold text-gray-900">24/7</p>
                <p className="text-xs text-gray-500">Emergency Care</p>
              </div>
            </div>

            <div className="animate-float-delayed absolute left-4 bottom-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <Shield className="text-white" size={20} />
              <div>
                <p className="text-sm font-bold text-white">ISO Certified</p>
                <p className="text-xs text-blue-200">Premium Healthcare</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
