import { useEffect, useRef } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const ARTICLES = [
  { img: 'https://placehold.co/400x240/DBEAFE/2563EB?text=Heart+Health', category: 'Cardiology', title: '10 Signs You Should See a Cardiologist This Year', desc: 'Heart disease remains the leading cause of death worldwide. These are the warning signs most people overlook.', date: 'June 18, 2026' },
  { img: 'https://placehold.co/400x240/D1FAE5/10B981?text=Mental+Health', category: 'Wellness', title: "The Science of Sleep: Why 7 Hours Isn't Enough for Everyone", desc: 'New research challenges the one-size-fits-all sleep recommendation and what it means for your health.', date: 'June 12, 2026' },
  { img: 'https://placehold.co/400x240/FEE2E2/EF4444?text=Child+Health', category: 'Pediatrics', title: 'Childhood Vaccines: What Parents Need to Know in 2026', desc: 'An updated guide to the vaccination schedule and the latest additions recommended for children under 12.', date: 'June 5, 2026' },
];

export default function Articles() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.art-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full mb-3">Health Blog</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Latest Health Articles</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Expert-written guides and insights to help you live a healthier life.</p>
        </div>
        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {ARTICLES.map(({ img, category, title, desc, date }) => (
            <div key={title} className="art-card section-hidden group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="overflow-hidden">
                <img src={img} alt={title} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full mb-3">{category}</span>
                <h3 className="font-bold text-gray-900 mb-2 leading-snug">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={11} /> {date}</span>
                  <button className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:gap-2 transition-all">
                    Read More <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
