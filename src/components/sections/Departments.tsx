import { useEffect, useRef } from 'react';
import {
  ArrowRight, Stethoscope, Heart, Brain, Bone, Baby, Zap, FlaskConical, ScanLine,
} from 'lucide-react';

const DEPARTMENTS = [
  { icon: Heart, title: 'Cardiology', desc: 'Heart & vascular disease treatment' },
  { icon: Brain, title: 'Neurology', desc: 'Brain & nervous system care' },
  { icon: Stethoscope, title: 'Dermatology', desc: 'Skin, hair & nail conditions' },
  { icon: FlaskConical, title: 'ENT', desc: 'Ear, nose & throat specialists' },
  { icon: Bone, title: 'Orthopedics', desc: 'Bone & joint surgery' },
  { icon: Baby, title: 'Pediatrics', desc: 'Child & adolescent health' },
  { icon: ScanLine, title: 'Radiology', desc: 'Advanced medical imaging' },
  { icon: Zap, title: 'Emergency', desc: '24/7 trauma & critical care' },
];

export default function Departments() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.dept-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 70)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full mb-3">Departments</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Explore Our Departments</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Specialized teams across every medical discipline, equipped with cutting-edge technology.</p>
        </div>
        <div ref={ref} className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {DEPARTMENTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="dept-card section-hidden group bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-6 hover:bg-gradient-to-br hover:from-blue-600 hover:to-blue-700 hover:border-blue-600 transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer">
              <div className="w-12 h-12 bg-white text-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 group-hover:text-white mb-1 transition-colors">{title}</h3>
              <p className="text-sm text-gray-500 group-hover:text-blue-100 mb-4 transition-colors">{desc}</p>
              <button className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:text-white transition-colors">
                View Doctors <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
