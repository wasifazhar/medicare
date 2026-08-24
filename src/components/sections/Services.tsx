import { useEffect, useRef } from 'react';
import {
  ArrowRight, Stethoscope, Heart, Brain, Bone, Baby, Zap, FlaskConical, ScanLine,
} from 'lucide-react';

const SERVICES = [
  { icon: Stethoscope, title: 'General Medicine', desc: 'Comprehensive care for everyday health concerns, chronic conditions, and preventive wellness.' },
  { icon: Heart, title: 'Cardiology', desc: 'Advanced heart care from diagnosis through treatment by expert cardiologists.' },
  { icon: Brain, title: 'Neurology', desc: 'Specialized treatment for brain, spine, and nervous system disorders.' },
  { icon: Bone, title: 'Orthopedics', desc: 'Surgical and non-surgical care for bone, joint, and muscle conditions.' },
  { icon: Baby, title: 'Pediatrics', desc: 'Dedicated healthcare for newborns, children, and adolescents.' },
  { icon: Zap, title: 'Emergency Care', desc: '24/7 emergency services with rapid-response trauma and critical care teams.' },
  { icon: FlaskConical, title: 'Laboratory', desc: 'State-of-the-art diagnostics with fast, accurate pathology and lab results.' },
  { icon: ScanLine, title: 'Radiology', desc: 'Full imaging suite including MRI, CT scan, X-ray, and ultrasound.' },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.svc-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 80)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Comprehensive Medical Services</h2>
          <p className="text-gray-500 max-w-xl mx-auto">From routine checkups to complex surgeries, MediCare delivers world-class healthcare across every specialty.</p>
        </div>
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="svc-card section-hidden group bg-white rounded-2xl p-6 shadow-sm border border-transparent hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
              <button className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
