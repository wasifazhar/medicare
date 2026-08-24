import PageLayout from '../components/PageLayout';
import PageBanner from '../components/PageBanner';
import Contact from '../components/sections/Contact';
import AppointmentCTA from '../components/sections/AppointmentCTA';

export default function ContactPage() {
  return (
    <PageLayout>
      <PageBanner
        title="Contact Us"
        subtitle="We're here whenever you need us — reach out or book an appointment today."
      />
      <Contact />
      <AppointmentCTA />
    </PageLayout>
  );
}
