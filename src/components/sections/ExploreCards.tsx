import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, Building2, UserCheck } from 'lucide-react';

const EXPLORE = [
  {
    icon: Stethoscope,
    title: 'Medical Services',
    desc: 'From general checkups to emergency care — explore our full range of patient services.',
    link: '/services',
    cta: 'View Services',
    color: 'blue',
  },
  {
    icon: Building2,
    title: 'Departments',
    desc: 'Specialized teams across cardiology, neurology, pediatrics, and more.',
    link: '/departments',
    cta: 'Browse Departments',
    color: 'emerald',
  },
  {
    icon: UserCheck,
    title: 'Our Doctors',
    desc: '150+ board-certified specialists ready to provide personalized, expert care.',
    link: '/doctors',
    cta: 'Meet Our Team',
    color: 'violet',
  },
] as const;

const COLOR_MAP = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600', hover: 'hover:border-blue-200' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', hover: 'hover:border-emerald-200' },
  violet: { bg: 'bg-violet-100', text: 'text-violet-600', hover: 'hover:border-violet-200' },
};

export default function ExploreCards() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.explore-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full mb-3">Explore MediCare</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Everything You Need in One Place</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Discover our services, departments, and specialists — each with dedicated pages for full details.</p>
        </div>
        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {EXPLORE.map(({ icon: Icon, title, desc, link, cta, color }) => {
            const c = COLOR_MAP[color];
            return (
              <Link
                key={title}
                to={link}
                className={`explore-card section-hidden group bg-white rounded-3xl p-8 border border-gray-100 ${c.hover} hover:shadow-xl hover:-translate-y-1 transition-all`}
              >
                <div className={`w-14 h-14 ${c.bg} ${c.text} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon size={26} />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">{desc}</p>
                <span className={`inline-flex items-center gap-1 text-sm font-semibold ${c.text} group-hover:gap-2 transition-all`}>
                  {cta} <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
