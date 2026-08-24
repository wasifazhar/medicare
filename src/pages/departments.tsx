import PageLayout from '../components/PageLayout';
import PageBanner from '../components/PageBanner';
import Departments from '../components/sections/Departments';

export default function DepartmentsPage() {
  return (
    <PageLayout>
      <PageBanner
        title="Departments"
        subtitle="Specialized teams across every medical discipline, equipped with cutting-edge technology."
      />
      <Departments />
    </PageLayout>
  );
}
