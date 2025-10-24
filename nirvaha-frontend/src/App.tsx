/**
 * Nirvaha App Component
 * 
 * Main application component that handles routing, authentication, and layout.
 * 
 * Features:
 * - Role-based authentication (user, doctor, hr, admin)
 * - Dashboard layouts for different user types
 * - Landing page with wellness services
 * - Admin panel for platform management
 * - Protected routes with role-based access control
 */

import { Routes, Route, Navigate, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

// Third-party providers and utilities
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { RoleProvider } from "./contexts/RoleContext";

// Layout components
import DashboardLayout from "./components/layout/DashboardLayout";

// Dashboard pages
import DoctorDashboard from "./pages/DoctorDashboard";
import HRDashboard from "./pages/HRDashboard";
import Analytics from "./pages/Analytics";
import Appointments from "./pages/Appointments";
import PatientProfile from "./pages/PatientProfile";
import Settings from "./pages/Settings";

// Landing page components
import Header from './components/Header';
import Footer from './components/Footer';
import CommunityHero from './components/CommunityHero';
import ConcernsWeAddress from './components/ConcernsWeAddress';
import TherapistDiscovery from './components/TherapistDiscovery';
import MindTraining from './components/MindTraining';
import MindhouseLanding from './components/MindhouseLanding';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import SEOHead from './components/SEOHead';
import SEOSummary from './components/SEOSummary';
import NirvahaOTT from './components/NirvahaOTT';

// Service components
import Services from './components/Services';
import CorporatePlan from './components/CorporatePlan';
import ZenChat from './components/ZenChat';
import GuidedMeditation from './components/GuidedMeditation';
import SoundHealing from './components/SoundHealing';
import Marketplace from './components/Marketplace';
import WellnessEvents from './components/WellnessEvents';
import PersonalizedSessions from './components/PersonalizedSessions';
import DiscussionRoom from './components/DiscussionRooms';
import Contact from './components/Contact';
import ProfessionalPage from './components/ProfessionalPage';
import Login from './components/Login';

// Core app components
import RegisterEvent from './components/RegisterEvent';
import CreateRoom from './components/CreateRoom';
import Profile from './components/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import CreateAccount from './components/CreateAccount';
import Gamification from './components/Gamification';
import EmployeeAnalyticsComponent from './components/EmployeeAnalytics';
import DoctorAvailabilityComponent from './components/DoctorAvailability';
import EmployeeAnalytics from './pages/EmployeeAnalytics';
import DoctorAvailability from './pages/DoctorAvailability';

// Admin components
import DoctorPage from './components/DoctorPage';
import CompanionPage from './components/CompanionPage';
import AdminMarketplacePage from './components/AdminMarketplacePage';
import CompanionRequestsReviewPage from './components/CompanionRequestsReviewPage'; 
import AdminHRPage from './components/AdminHRPage';
import AdminPage from './components/AdminPage';
import RegisterCompanionRequest from './components/RegisterCompanionRequest';

// Create a client
const queryClient = new QueryClient();

/**
 * Main App Content Component
 * 
 * Handles the main routing logic and component rendering based on the current route.
 * Includes authentication checks and role-based access control.
 */
const MainAppContent = () => {

  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/30 relative overflow-hidden">
        {/* Sacred Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-200/20 rounded-full blur-3xl animate-sacred-pulse"></div>
          <div className="absolute top-40 right-20 w-48 h-48 bg-teal-200/15 rounded-full blur-3xl animate-spiritual-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-cyan-200/20 rounded-full blur-3xl animate-ping" style={{animationDelay: '4s'}}></div>
          <div className="absolute top-1/2 right-1/3 w-36 h-36 bg-emerald-100/25 rounded-full blur-3xl animate-sacred-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/4 left-1/2 w-24 h-24 bg-teal-100/20 rounded-full blur-2xl animate-quantum-float" style={{animationDelay: '3s'}}></div>
          <div className="absolute bottom-1/4 right-1/5 w-28 h-28 bg-cyan-100/15 rounded-full blur-2xl animate-cosmic-drift" style={{animationDelay: '5s'}}></div>
        </div>

        {/* Quantum Field Overlay */}
        <div className="absolute inset-0 quantum-field opacity-20"></div>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={
          <div className="min-h-screen relative">
            <SEOHead 
              title="Nirvaha - AI-Powered Holistic Mental Wellness Platform | Spiritual Healing & Therapy"
              description="Transform your mental wellness with Nirvaha's AI-powered emotional healing platform. Combining ancient spiritual wisdom with modern therapy, meditation, and professional counseling services for complete holistic healing."
              keywords="mental wellness, AI therapy, meditation, holistic healing, emotional support, spiritual wellness, Bhagavad Gita, modern therapy, mindfulness, stress relief, anxiety treatment, depression help, corporate wellness, mental health app"
              canonical="https://nirvaha.org"
            />
            <Header />
            <main>
              <CommunityHero />
              <ConcernsWeAddress />
              <TherapistDiscovery />
              <MindTraining />
              <MindhouseLanding />
              <NirvahaOTT />
              <SEOSummary />
              <Testimonials />
              <FAQ />
            </main>
            <Footer />
          </div>
        } />

        {/* Public Routes */}
        <Route path="/login" element={
          <div className="min-h-screen">  
            <Header />
            <main className='pt-20'>
              <Login />
            </main>
          </div>
        } />
        <Route path="/create-account" element={
          <div className="min-h-screen">
            <main>
              <CreateAccount />
            </main>
          </div>
        } />
        <Route path="/contact" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <Contact />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/corporate" element={
          <div className="min-h-screen">
            <SEOHead 
              title="Corporate Wellness Programs | Nirvaha - AI-Powered Employee Mental Health Solutions"
              description="Transform your workplace with Nirvaha's comprehensive corporate wellness programs. AI-powered mental health solutions, stress management, and employee wellness initiatives for improved productivity and satisfaction."
              keywords="corporate wellness, employee mental health, workplace stress management, corporate meditation, employee wellness programs, HR wellness solutions, workplace mindfulness, corporate therapy"
              canonical="https://nirvaha.org/corporate"
            />
            <Header />
            <main>
              <CorporatePlan />
            </main>
            <Footer />
          </div>
        } />

        {/* Service Routes */}
        <Route path="/services" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <Services />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/zenchat" element={
          <div className="min-h-screen">
            <Header />
            <main className="pt-20">
              <ZenChat />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/guided-meditation" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <GuidedMeditation />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/sound-healing" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <SoundHealing />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/marketplace" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <Marketplace />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/events" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <WellnessEvents />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/personalized-sessions" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <PersonalizedSessions />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/discussion-rooms" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <DiscussionRoom />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/professional" element={
          <div className="min-h-screen">
            <Header />
            <main>
              <ProfessionalPage />
            </main>
            <Footer />
          </div>
        } />

        {/* Protected Service Routes */}
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <Profile />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/register-event" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <RegisterEvent />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/create-room" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <CreateRoom />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/gamification" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <Gamification />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <AdminPage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/admin/hr" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <AdminHRPage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/admin/marketplace" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <AdminMarketplacePage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/admin/companion-requests" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <CompanionRequestsReviewPage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <DashboardLayout>
              <Routes>
                <Route path="doctor" element={
                  <ProtectedRoute allowedRoles={['doctor']}>
                    <DoctorDashboard />
                  </ProtectedRoute>
                } />
                <Route path="hr" element={
                  <ProtectedRoute allowedRoles={['hr']}>
                    <HRDashboard />
                  </ProtectedRoute>
                } />
                <Route path="analytics" element={<Analytics />} />
                <Route path="employee-analytics" element={<EmployeeAnalytics />} />
                <Route path="doctor-availability" element={<DoctorAvailability />} />
                <Route path="appointments" element={<Appointments />} />
                <Route path="patient-profile" element={<PatientProfile />} />
                <Route path="settings" element={<Settings />} />
                <Route index element={<Navigate to="/dashboard/analytics" replace />} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Companion and Doctor Routes */}
        <Route path="/companion" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <CompanionPage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/doctor" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <DoctorPage />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/register-companion-request" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <RegisterCompanionRequest />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />

        {/* Legacy Routes for backward compatibility */}
        <Route path="/employee-analytics" element={
          <ProtectedRoute allowedRoles={['user', 'doctor', 'hr', 'admin']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <EmployeeAnalyticsComponent />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/doctor-availability" element={
          <ProtectedRoute allowedRoles={['doctor']}>
            <div className="min-h-screen">
              <Header />
              <main>
                <DoctorAvailabilityComponent />
              </main>
              <Footer />
            </div>
          </ProtectedRoute>
        } />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

/**
 * Main App Component
 * 
 * Root component that provides context providers and routing setup.
 * Wraps the entire application with necessary providers for state management,
 * authentication, and UI components.
 */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RoleProvider>
          <TooltipProvider>
            <Router>
              <MainAppContent />
              <Toaster />
              <Sonner />
            </Router>
          </TooltipProvider>
        </RoleProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
