import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import QuoteModal from './components/QuoteModal';
import VideoModal from './components/VideoModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import { fallbackSiteData } from './data/fallbackSiteData';
import { fetchSiteData } from './services/api';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [siteData, setSiteData] = useState(fallbackSiteData);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
    const shouldHydrate = Boolean(apiBase) || import.meta.env.VITE_ENABLE_API_HYDRATION === 'true';
    if (!shouldHydrate) return undefined;

    let active = true;
    fetchSiteData()
      .then((data) => {
        if (active && data) {
          setSiteData(data);
        }
      })
      .catch(() => {
        // Fallback data already loaded so the site remains usable if PHP server is offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Topbar company={siteData.company} />
      <Navbar company={siteData.company} onOpenQuote={() => setQuoteOpen(true)} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                siteData={siteData}
                onOpenVideo={() => setVideoOpen(true)}
                onOpenQuote={() => setQuoteOpen(true)}
              />
            }
          />
          <Route path="/about" element={<AboutPage siteData={siteData} />} />
          <Route path="/service" element={<ServicesPage siteData={siteData} />} />
          <Route path="/contact" element={<ContactPage siteData={siteData} />} />
          <Route
            path="*"
            element={
              <HomePage
                siteData={siteData}
                onOpenVideo={() => setVideoOpen(true)}
                onOpenQuote={() => setQuoteOpen(true)}
              />
            }
          />
        </Routes>
      </main>

      <Footer company={siteData.company} onOpenQuote={() => setQuoteOpen(true)} />
      <BackToTop />

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        services={siteData.services}
      />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
