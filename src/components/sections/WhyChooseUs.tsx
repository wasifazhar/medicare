import { useEffect, useRef } from 'react';
import {
  Star, UserCheck, Cpu, ShieldAlert, Calendar, BadgeDollarSign, FileText,
} from 'lucide-react';

const FEATURES = [
  { icon: UserCheck, title: 'Experienced Doctors', desc: '150+ board-certified specialists with decades of practice' },
  { icon: Cpu, title: 'Advanced Equipment', desc: 'Latest medical technology for precise diagnostics and treatment' },
  { icon: ShieldAlert, title: 'Emergency Services', desc: 'Round-the-clock trauma and critical care response teams' },
  { icon: Calendar, title: 'Online Appointments', desc: 'Book, reschedule, or cancel appointments from anywhere' },
  { icon: BadgeDollarSign, title: 'Affordable Care', desc: 'Transparent pricing, insurance support, and flexible payment plans' },
  { icon: FileText, title: 'Digital Medical Records', desc: 'Secure access to your full medical history in one place' },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.why-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://placehold.co/600x520/DBEAFE/2563EB?text=MediCare+Hospital" alt="MediCare Hospital interior" className="w-full object-cover" />
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <Star className="text-white" size={20} fill="white" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-gray-900">4.9/5</p>
                <p className="text-xs text-gray-500">Patient Satisfaction</p>
              </div>
            </div>
          </div>
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">Why MediCare</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Healthcare You Can <span className="text-blue-600">Trust</span>
            </h2>
            <p className="text-gray-500 mb-8">We combine compassionate care with medical excellence, ensuring every patient receives the best possible outcome.</p>
            <div ref={ref} className="grid sm:grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="why-card section-hidden flex items-start gap-3 bg-white rounded-2xl p-4 border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 mb-0.5">{title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
