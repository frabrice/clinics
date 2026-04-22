import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Doctors from './pages/Doctors';
import HealthTips from './pages/HealthTips';
import Contact from './pages/Contact';
import DashboardLayout from './dashboard/DashboardLayout';
import Overview from './dashboard/pages/Overview';
import Appointments from './dashboard/pages/Appointments';
import Messages from './dashboard/pages/Messages';
import HealthUpdates from './dashboard/pages/HealthUpdates';
import Subscribers from './dashboard/pages/Subscribers';
import Analytics from './dashboard/pages/Analytics';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public site */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/doctors" element={<PublicLayout><Doctors /></PublicLayout>} />
        <Route path="/health-tips" element={<PublicLayout><HealthTips /></PublicLayout>} />
        <Route path="/health-tips/:id" element={<PublicLayout><HealthTips /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="messages" element={<Messages />} />
          <Route path="health-updates" element={<HealthUpdates />} />
          <Route path="subscribers" element={<Subscribers />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <PublicLayout>
              <div className="min-h-screen flex items-center justify-center text-center pt-24">
                <div>
                  <div className="font-serif text-8xl text-teal-200 mb-4">404</div>
                  <h1 className="font-serif text-2xl text-gray-900 mb-2">Page Not Found</h1>
                  <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-primary">Return Home</a>
                </div>
              </div>
            </PublicLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
