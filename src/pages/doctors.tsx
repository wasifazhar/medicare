import PageLayout from '../components/PageLayout';
import PageBanner from '../components/PageBanner';
import Doctors from '../components/sections/Doctors';

export default function DoctorsPage() {
  return (
    <PageLayout>
      <PageBanner
        title="Our Doctors"
        subtitle="World-class physicians dedicated to delivering exceptional, patient-centered care."
      />
      <Doctors />
    </PageLayout>
  );
}
