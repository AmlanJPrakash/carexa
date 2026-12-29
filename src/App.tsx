import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SmoothScroll } from './components/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { PlatformPage } from './pages/PlatformPage';
import { SolutionPage } from './pages/SolutionPage';
import { RpmPage } from './pages/RpmPage';
import { CcmPage } from './pages/CcmPage';
import { PcmPage } from './pages/PcmPage';
import { AboutPage } from './pages/AboutPage';
import { SecurityPage } from './pages/SecurityPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { BookDemoPage } from './pages/BookDemoPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

function AppShell() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const openDemo = () => navigate('/book-demo');

  // Show the blue pre-footer CTA only on pages that don't already have a tailored closing CTA
  const showFooterCta =
    pathname === '/' ||
    pathname.startsWith('/solutions') ||
    pathname === '/company/about';

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#0f172a]">
      <ScrollProgressBar dark={false} />
      <Navbar dark={false} onBookDemo={openDemo} />

      <div key={pathname} className="animate-page-enter">
        <Routes>
          <Route path="/" element={<HomePage onBookDemo={openDemo} />} />
          <Route path="/platform" element={<Navigate to="/platform/monitor" replace />} />
          <Route path="/platform/:module" element={<PlatformPage onBookDemo={openDemo} />} />
          <Route path="/solutions" element={<Navigate to="/solutions/physician-groups" replace />} />
          <Route path="/solutions/:vertical" element={<SolutionPage onBookDemo={openDemo} />} />
          <Route path="/programs/rpm" element={<RpmPage onBookDemo={openDemo} />} />
          <Route path="/programs/ccm" element={<CcmPage onBookDemo={openDemo} />} />
          <Route path="/programs/pcm" element={<PcmPage onBookDemo={openDemo} />} />
          <Route path="/company/about" element={<AboutPage onBookDemo={openDemo} />} />
          <Route path="/company/security" element={<SecurityPage onBookDemo={openDemo} />} />
          <Route path="/company/features" element={<FeaturesPage onBookDemo={openDemo} />} />
          <Route path="/book-demo" element={<BookDemoPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms-of-service" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer onBookDemo={openDemo} showCta={showFooterCta} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollToTop />
        <AppShell />
      </SmoothScroll>
    </BrowserRouter>
  );
}
