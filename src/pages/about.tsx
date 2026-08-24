import PageLayout from '../components/PageLayout';
import PageBanner from '../components/PageBanner';
import Stats from '../components/sections/Stats';
import OurStory from '../components/sections/OurStory';
import Testimonials from '../components/sections/Testimonials';

export default function AboutPage() {
  return (
    <PageLayout>
      <PageBanner
        title="About MediCare"
        subtitle="Delivering exceptional, compassionate healthcare to every patient since 2011."
      />
      <Stats />
      <OurStory />
      <Testimonials />
    </PageLayout>
  );
}
