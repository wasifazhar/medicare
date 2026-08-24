import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  { name: 'Fatima Al-Rashid', role: 'Heart Patient', rating: 5, review: 'The cardiology team at MediCare gave me a second chance at life. The care was exceptional — from diagnosis through recovery, every step was explained clearly and handled with compassion.', avatar: 'https://placehold.co/60x60/DBEAFE/2563EB?text=F' },
  { name: 'Marcus Thompson', role: 'Orthopedic Patient', rating: 5, review: 'After a sports injury, Dr. Chen had me back on my feet in record time. The facility is world-class, the staff genuinely cares, and the online booking system made everything so convenient.', avatar: 'https://placehold.co/60x60/D1FAE5/10B981?text=M' },
  { name: 'Priya Sharma', role: 'Pediatric Parent', rating: 5, review: "MediCare's pediatric ward is fantastic. Dr. Aisha and her team put my daughter completely at ease. The digital records system means I always have her health history accessible.", avatar: 'https://placehold.co/60x60/FEE2E2/EF4444?text=P' },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.test-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 120)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">Patient Stories</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">What Our Patients Say</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Real stories from patients whose lives were changed by MediCare.</p>
        </div>
        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, role, rating, review, avatar }) => (
            <div key={name} className="test-card section-hidden bg-white rounded-3xl p-7 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400" fill="#FBBF24" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{review}"</p>
              <div className="flex items-center gap-3">
                <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-gray-900 text-sm">{name}</p>
                  <p className="text-xs text-gray-400">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
