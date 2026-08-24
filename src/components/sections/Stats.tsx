import { useEffect, useRef } from 'react';
import { UserCheck, Building2, Users, Award } from 'lucide-react';

const STATS = [
  { icon: UserCheck, value: '150+', label: 'Expert Doctors', color: 'blue' },
  { icon: Building2, value: '25+', label: 'Departments', color: 'emerald' },
  { icon: Users, value: '20,000+', label: 'Happy Patients', color: 'violet' },
  { icon: Award, value: '15+', label: 'Years Experience', color: 'amber' },
] as const;

const STAT_COLOR: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  violet: 'bg-violet-100 text-violet-600',
  amber: 'bg-amber-100 text-amber-600',
};

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.stat-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="stat-card section-hidden bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <div className={`w-14 h-14 ${STAT_COLOR[color]} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <Icon size={24} />
              </div>
              <p className="text-3xl font-extrabold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
