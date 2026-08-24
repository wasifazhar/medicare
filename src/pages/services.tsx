import PageLayout from '../components/PageLayout';
import PageBanner from '../components/PageBanner';
import Services from '../components/sections/Services';

export default function ServicesPage() {
  return (
    <PageLayout>
      <PageBanner
        title="Our Services"
        subtitle="From routine checkups to complex surgeries, MediCare delivers world-class healthcare across every specialty."
      />
      <Services />
    </PageLayout>
  );
}
