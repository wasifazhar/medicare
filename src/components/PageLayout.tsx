import Header from './Header';
import Footer from './Footer';

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-sans text-gray-900">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
