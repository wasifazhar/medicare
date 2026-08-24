import { useEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';

const DOCTORS = [
  { name: 'Dr. Sarah Mitchell', spec: 'Cardiologist', exp: '14 yrs', rating: 4.9, reviews: 320, img: 'https://placehold.co/200x220/DBEAFE/2563EB?text=Dr.+Sarah' },
  { name: 'Dr. James Patel', spec: 'Neurologist', exp: '11 yrs', rating: 4.8, reviews: 278, img: 'https://placehold.co/200x220/D1FAE5/10B981?text=Dr.+James' },
  { name: 'Dr. Aisha Rahman', spec: 'Pediatrician', exp: '9 yrs', rating: 4.9, reviews: 415, img: 'https://placehold.co/200x220/FEE2E2/EF4444?text=Dr.+Aisha' },
  { name: 'Dr. Michael Chen', spec: 'Orthopedic Surgeon', exp: '16 yrs', rating: 4.7, reviews: 192, img: 'https://placehold.co/200x220/EDE9FE/7C3AED?text=Dr.+Michael' },
];

export default function Doctors() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.doc-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-100 px-3 py-1 rounded-full mb-3">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Meet Our Specialists</h2>
          <p className="text-gray-500 max-w-xl mx-auto">World-class physicians dedicated to delivering exceptional, patient-centered care.</p>
        </div>
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map(({ name, spec, exp, rating, reviews, img }) => (
            <div key={name} className="doc-card section-hidden group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                <img src={img} alt={name} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white rounded-full px-2.5 py-1 flex items-center gap-1 shadow text-xs font-bold text-amber-500">
                  <Star size={11} fill="#F59E0B" /> {rating}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900">{name}</h3>
                <p className="text-sm text-blue-600 font-medium mb-1">{spec}</p>
                <p className="text-xs text-gray-400 mb-1">{exp} experience · {reviews} reviews</p>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Book</button>
                  <button className="flex-1 py-2 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-200 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all">
            View All Doctors <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
