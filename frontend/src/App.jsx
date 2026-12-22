import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import FestiveBanner from './components/FestiveBanner';
import FestiveOverlay from './components/FestiveOverlay';
import ChristmasTree from './components/ChristmasTree';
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
import AdminPage from './pages/AdminPage';
import { fallbackSiteData } from './data/fallbackSiteData';
import { fetchSiteData, fetchThemeConfig, trackPageView } from './services/api';

const THEME_STORAGE_KEY = 'olashai_theme_settings_v3';

const DEFAULT_THEME_CONFIG = {
  enabled: true,
  activeTheme: 'christmas_newyear',
  showEffects: true,
  bannerText:
    'Season’s Greetings! Merry Christmas & Happy New Year from Ola Shai Global Services Ltd.',
};

function loadInitialTheme() {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_THEME_CONFIG;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_THEME_CONFIG, ...parsed };
  } catch {
    return DEFAULT_THEME_CONFIG;
  }
}

function ScrollAndTrack() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');
  const [siteData, setSiteData] = useState(fallbackSiteData);
  const [themeConfig, setThemeConfig] = useState(loadInitialTheme);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  // Apply active theme attribute on <html>
  useEffect(() => {
    const effective =
      themeConfig.enabled && themeConfig.activeTheme !== 'default'
        ? themeConfig.activeTheme
        : 'default';
    document.documentElement.setAttribute('data-theme', effective);
  }, [themeConfig]);

  function handleUpdateTheme(nextConfig) {
    setThemeConfig(nextConfig);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // ignore storage quota errors
    }
  }

  useEffect(() => {
    const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
    const shouldHydrate =
      Boolean(apiBase) || import.meta.env.VITE_ENABLE_API_HYDRATION === 'true';
    if (!shouldHydrate) return undefined;

    let active = true;
    fetchSiteData()
      .then((data) => {
        if (active && data) {
          setSiteData(data);
        }
      })
      .catch(() => {});

    fetchThemeConfig()
      .then((data) => {
        if (active && data) {
          handleUpdateTheme(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <ScrollAndTrack />
      {!isAdminRoute && <FestiveOverlay themeConfig={themeConfig} />}
      {!isAdminRoute && <FestiveBanner themeConfig={themeConfig} />}
      {!isAdminRoute && <Topbar company={siteData.company} />}
      {!isAdminRoute && (
        <Navbar company={siteData.company} onOpenQuote={() => setQuoteOpen(true)} />
      )}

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
            path="/admin"
            element={
              <AdminPage
                siteData={siteData}
                onUpdateSiteData={setSiteData}
                themeConfig={themeConfig}
                onUpdateTheme={handleUpdateTheme}
              />
            }
          />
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

      {!isAdminRoute && (
        <Footer company={siteData.company} onOpenQuote={() => setQuoteOpen(true)} />
      )}
      {!isAdminRoute && <ChristmasTree themeConfig={themeConfig} />}
      {!isAdminRoute && <BackToTop />}

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        services={siteData.services}
      />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}
