import PageLayout from '../components/PageLayout';
import Hero from '../components/Hero';
import HowItWorks from '../components/sections/HowItWorks';
import ExploreCards from '../components/sections/ExploreCards';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Articles from '../components/sections/Articles';
import HomeCTA from '../components/sections/HomeCTA';

export default function HomePage() {
  return (
    <PageLayout>
      <Hero />
      <HowItWorks />
      <ExploreCards />
      <WhyChooseUs />
      <Articles />
      <HomeCTA />
    </PageLayout>
  );
}
