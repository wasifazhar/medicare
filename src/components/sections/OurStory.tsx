import { useEffect, useRef } from 'react';
import { Target, Eye, Heart, Award, Users, Lightbulb } from 'lucide-react';

const MILESTONES = [
  { year: '2011', event: 'MediCare founded with a single clinic and a team of 12 physicians.' },
  { year: '2016', event: 'Expanded to 10 departments and opened our state-of-the-art diagnostic center.' },
  { year: '2021', event: 'Launched digital records and online appointment booking for all patients.' },
  { year: '2026', event: 'Serving 20,000+ patients with 150+ specialists across 25 departments.' },
];

const VALUES = [
  { icon: Heart, title: 'Compassion', desc: 'Every patient is treated with empathy, dignity, and respect.' },
  { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest clinical and ethical standards.' },
  { icon: Users, title: 'Collaboration', desc: 'Multidisciplinary teams work together for the best outcomes.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We invest in modern technology to improve diagnosis and care.' },
];

export default function OurStory() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.querySelectorAll('.story-item').forEach((c, i) => setTimeout(() => c.classList.add('in-view'), i * 100)); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-3">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Built on a Promise of Better Healthcare
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              MediCare began in 2011 with a simple belief: quality healthcare should be accessible, affordable, and delivered with genuine compassion. What started as a small community clinic has grown into a full-service hospital trusted by thousands of families.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Today, our team of board-certified specialists, nurses, and support staff work every day to uphold that founding promise — combining advanced medicine with the personal touch every patient deserves.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Target size={20} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Our Mission</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                To deliver exceptional, patient-centered healthcare that improves lives and strengthens our community.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Eye size={20} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Our Vision</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                To be the most trusted healthcare provider in the region, known for clinical excellence and compassionate care.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">Our Journey</h3>
            <div ref={ref} className="space-y-6">
              {MILESTONES.map(({ year, event }) => (
                <div key={year} className="story-item section-hidden flex gap-4">
                  <div className="shrink-0 w-16 text-right">
                    <span className="text-sm font-extrabold text-blue-600">{year}</span>
                  </div>
                  <div className="relative pb-6 border-l-2 border-blue-100 pl-6 last:pb-0">
                    <span className="absolute -left-[5px] top-1 w-2 h-2 bg-blue-600 rounded-full" />
                    <p className="text-sm text-gray-600 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">Our Core Values</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="story-item section-hidden bg-white rounded-2xl p-5 border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-3">
                    <Icon size={18} />
                  </div>
                  <h4 className="font-bold text-sm text-gray-900 mb-1">{title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
