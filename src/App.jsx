import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Onboarding from './components/Onboarding';
import Home from './pages/Home';
import Universities from './pages/Universities';
import UniversityProfile from './pages/UniversityProfile';
import DecisionHelper from './pages/DecisionHelper';
import Compare from './pages/Compare';
import Scholarships from './pages/Scholarships';
import CostCalculator from './pages/CostCalculator';
import Dashboard from './pages/Dashboard';
import Stories from './pages/Stories';
import Profile from './pages/Profile';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Methodology from './pages/Methodology';
import Contact from './pages/Contact';
import CookieConsent from './components/CookieConsent';
import './index.css';

function App() {
  // Check if user has completed onboarding
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem('universe_onboarding_complete');
    if (!hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('universe_onboarding_complete', 'true');
    setShowOnboarding(false);
  };

  return (
    <Router>
      <AuthProvider>
        <div className="app">
          {/* Onboarding Modal for New Users */}
          {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}

          {/* Skip to content link for accessibility */}
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Navbar />
          <AuthModal />
          <main id="main-content">
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/universities" element={<Universities />} />
              <Route path="/university/:id" element={<UniversityProfile />} />
              <Route path="/university/:id/*" element={<UniversityProfile />} />

              {/* Tools */}
              <Route path="/tools" element={<DecisionHelper />} />
              <Route path="/tools/decision-helper" element={<DecisionHelper />} />
              <Route path="/tools/cost-calculator" element={<CostCalculator />} />
              <Route path="/compare" element={<Compare />} />

              {/* User */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Others */}
              <Route path="/scholarships" element={<Scholarships />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/about" element={<About />} />

              {/* Legal & Info */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/methodology" element={<Methodology />} />
              <Route path="/contact" element={<Contact />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <CookieConsent />
        </div>
      </AuthProvider>
    </Router>
  );
}

function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 'var(--nav-height)',
      gap: 'var(--space-4)',
      textAlign: 'center',
      padding: 'var(--space-5)'
    }}>
      <div style={{ fontSize: '64px' }}>🔍</div>
      <h1 className="text-display-2">Page Not Found</h1>
      <p className="text-body-large text-secondary-color">
        The page you're looking for doesn't exist
      </p>
      <a href="/" className="btn btn-primary">
        ← Back to Home
      </a>
    </div>
  );
}

export default App;

