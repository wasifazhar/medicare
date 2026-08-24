import { useEffect, useRef } from 'react';
import { Search, CalendarCheck, HeartPulse } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Find Your Specialist',
    desc: 'Browse our doctors and departments to find the right expert for your needs.',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Book an Appointment',
    desc: 'Choose a convenient time online or call us — same-day slots available for urgent cases.',
  },
  {
    icon: HeartPulse,
    step: '03',
    title: 'Receive Quality Care',
    desc: 'Visit our facility and get personalized treatment from our experienced medical team.',
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.step-card').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 120)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Getting Care Is Simple</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Three easy steps from finding a doctor to receiving world-class treatment at MediCare.</p>
        </div>
        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {STEPS.map(({ icon: Icon, step, title, desc }) => (
            <div key={step} className="step-card section-hidden relative bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <span className="text-5xl font-extrabold text-blue-100 absolute top-4 right-6">{step}</span>
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-5">
                <Icon size={26} />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
