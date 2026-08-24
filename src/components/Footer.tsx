import { Share2, MessageCircle, Heart, PlayCircle } from 'lucide-react';

const FOOTER_COLS = [
  { heading: 'Quick Links', links: ['Home', 'About Us', 'Doctors', 'Services', 'Blog', 'Careers'] },
  { heading: 'Departments', links: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Radiology', 'Emergency'] },
  { heading: 'Patient Services', links: ['Book Appointment', 'Medical Records', 'Insurance', 'Patient Portal', 'Pharmacy', 'Lab Results'] },
];

const SOCIAL_ICONS = [Share2, MessageCircle, Heart, PlayCircle];
const SOCIAL_LABELS = ['Facebook', 'Twitter', 'Instagram', 'YouTube'];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🏥</span>
              </div>
              <span className="text-xl font-bold text-white">Medi<span className="text-blue-400">Care</span></span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-gray-400 max-w-xs">
              Delivering exceptional, compassionate healthcare to every patient since 2011. Your health, our priority.
            </p>
            <div className="flex gap-3">
              {SOCIAL_ICONS.map((Icon, i) => (
                <a key={i} href="#" aria-label={SOCIAL_LABELS[i]} className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-white font-bold text-sm mb-4">{heading}</h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 border-t border-gray-800 pt-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold mb-1">Stay Informed</h3>
              <p className="text-sm text-gray-400">Subscribe for health tips and news from our doctors.</p>
            </div>
            <div className="flex gap-2 max-w-sm w-full">
              <input type="email" placeholder="Your email address" aria-label="Email for newsletter" className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
              <button className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© 2026 MediCare Hospital. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
