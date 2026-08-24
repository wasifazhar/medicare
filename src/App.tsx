import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/home';
import AboutPage from './pages/about';
import DoctorsPage from './pages/doctors';
import DepartmentsPage from './pages/departments';
import ServicesPage from './pages/services';
import ContactPage from './pages/contact';
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import PatientDashboard from './pages/dashboard';
import AdminDashboard from './pages/admin-dashboard';
import DoctorDashboard from './pages/doctor-dashboard';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard/*" element={<PatientDashboard />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/doctor/*" element={<DoctorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
