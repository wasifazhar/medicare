export default function PageBanner({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="pt-20 bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-16 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">{title}</h1>
        {subtitle && <p className="text-gray-500 max-w-xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
