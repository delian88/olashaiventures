import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import usePageSeo from '../hooks/usePageSeo';
import AdminAnalyticsView from '../components/AdminAnalyticsView';
import '../styles/admin.css';
import {
  adminLogin,
  adminLogout,
  fetchAdminDashboard,
  saveAdminSection,
  saveThemeConfig,
} from '../services/api';

const TOKEN_KEY = 'olashai_admin_token';
const ADMIN_USER_KEY = 'olashai_admin_user';

const THEME_OPTIONS = [
  {
    id: 'christmas_newyear',
    name: 'Christmas & New Year',
    description: 'Festive crimson, evergreen & gold palette with snowfall and golden sparkles.',
    swatches: ['#C81E32', '#0B2536', '#D99B16'],
    defaultBanner:
      'Season’s Greetings! Merry Christmas & Happy New Year from Ola Shai Global Services Ltd.',
  },
  {
    id: 'christmas',
    name: 'Christmas Theme',
    description: 'Classic crimson red & pine green palette with gentle falling snow.',
    swatches: ['#C81E32', '#0B3624', '#FFFFFF'],
    defaultBanner:
      'Merry Christmas from Ola Shai Global Services Ltd! Wishing you joy, peace & reliable power.',
  },
  {
    id: 'newyear',
    name: 'New Year Theme',
    description: 'Midnight navy & champagne gold celebration theme with golden sparkles.',
    swatches: ['#D99B16', '#08132B', '#F5C451'],
    defaultBanner:
      'Happy New Year from Ola Shai Global Services Ltd! Powering your biggest projects ahead.',
  },
  {
    id: 'default',
    name: 'Standard Brand Theme',
    description: 'Original Ola Shai Global Services Ltd industrial orange & deep navy look.',
    swatches: ['#FF5E14', '#071936', '#F8FAFC'],
    defaultBanner: '',
  },
];

const NAV_GROUPS = [
  {
    label: 'Menu',
    items: [
      { id: 'analytics', label: 'Analytics', icon: 'bi-grid-1x2-fill' },
      { id: 'inbox', label: 'Inbox & Leads', icon: 'bi-inbox-fill' },
    ],
  },
  {
    label: 'Website CMS',
    items: [
      { id: 'company', label: 'Company & Contact', icon: 'bi-building' },
      { id: 'heroSlides', label: 'Hero Slides', icon: 'bi-images' },
      { id: 'facts', label: 'Stats & Features', icon: 'bi-bar-chart-line' },
      { id: 'services', label: 'Services', icon: 'bi-lightning-charge' },
      { id: 'projects', label: 'Projects', icon: 'bi-briefcase' },
      { id: 'team', label: 'Team', icon: 'bi-people' },
      { id: 'testimonials', label: 'Testimonials', icon: 'bi-chat-quote' },
    ],
  },
  {
    label: 'Tools',
    items: [{ id: 'theme', label: 'Seasonal Themes', icon: 'bi-palette' }],
  },
];

function formatDashboardDate() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

export default function AdminPage({
  siteData,
  onUpdateSiteData,
  themeConfig,
  onUpdateTheme,
}) {
  usePageSeo({
    title: 'Admin Dashboard — Ola Shai Global Services Ltd',
    description: 'Visitor analytics, leads inbox, and full website CMS.',
    path: '/admin',
    robots: 'noindex, nofollow',
  });

  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem(ADMIN_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [email, setEmail] = useState('info@olashai.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('analytics');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [draftSite, setDraftSite] = useState(siteData);
  const [draftTheme, setDraftTheme] = useState(themeConfig);
  const [inbox, setInbox] = useState({ contacts: [], quotes: [], subscribers: [] });
  const [analytics, setAnalytics] = useState(null);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    setDraftSite(siteData);
  }, [siteData]);

  useEffect(() => {
    setDraftTheme(themeConfig);
  }, [themeConfig]);

  async function loadDashboard(activeToken) {
    setRefreshing(true);
    try {
      const data = await fetchAdminDashboard(activeToken);
      setAdminUser(data.admin);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      if (data.siteData) {
        setDraftSite(data.siteData);
        onUpdateSiteData(data.siteData);
      }
      if (data.theme) {
        setDraftTheme(data.theme);
        onUpdateTheme(data.theme);
      }
      if (data.inbox) {
        setInbox(data.inbox);
      }
      if (data.analytics) {
        setAnalytics(data.analytics);
      }
    } catch (err) {
      if (err?.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(ADMIN_USER_KEY);
        setToken('');
        setAdminUser(null);
      }
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    if (!token) return;
    loadDashboard(token);
  }, [token]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const data = await adminLogin(email.trim(), password);
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
      setToken(data.token);
      setAdminUser(data.admin);
      setPassword('');
    } catch (err) {
      setAuthError(err.message || 'Sign in failed.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    if (token) {
      await adminLogout(token).catch(() => {});
    }
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
    setToken('');
    setAdminUser(null);
    setStatus({ type: '', message: '' });
  }

  async function handleSaveSection(section, data) {
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await saveAdminSection(token, section, data);
      if (res.data) {
        onUpdateSiteData(res.data);
        setDraftSite(res.data);
      }
      setStatus({ type: 'success', message: res.message || 'Section updated.' });
    } catch (err) {
      setStatus({ type: 'danger', message: err.message || 'Update failed.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveTheme(e) {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await saveThemeConfig(draftTheme, token);
      if (res.data) {
        onUpdateTheme(res.data);
        setDraftTheme(res.data);
      }
      setStatus({ type: 'success', message: res.message || 'Theme updated.' });
    } catch (err) {
      setStatus({ type: 'danger', message: err.message || 'Theme update failed.' });
    } finally {
      setSaving(false);
    }
  }

  const updateListItem = (key, idx, field, value) => {
    setDraftSite((prev) => {
      const copy = [...prev[key]];
      copy[idx] = { ...copy[idx], [field]: value };
      return { ...prev, [key]: copy };
    });
  };

  const removeListItem = (key, idx) => {
    setDraftSite((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }));
  };

  const addListItem = (key, template) => {
    setDraftSite((prev) => ({
      ...prev,
      [key]: [...prev[key], template],
    }));
  };

  const allNavItems = NAV_GROUPS.flatMap((g) => g.items);
  const activeTabLabel =
    allNavItems.find((i) => i.id === activeTab)?.label || 'Visitor Analytics';
  const totalLeads = (inbox.contacts?.length || 0) + (inbox.quotes?.length || 0);

  if (!token || !adminUser) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="admin-brand-mark">
              <img src="/img/ola-shai-one.png" alt="Ola Shai Logo" />
            </span>
            <div>
              <h1 className="h4 mb-0">Ola Shai Admin</h1>
              <span className="small text-muted">Website CMS &amp; Analytics</span>
            </div>
          </div>

          <form onSubmit={handleLogin} noValidate>
            <div className="mb-3">
              <label htmlFor="admin-email" className="form-label fw-semibold small">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                className="form-control"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="admin-password" className="form-label fw-semibold small">
                Password
              </label>
              <div className="password-field-wrap">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <i
                    className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {authError && (
              <div role="alert" className="alert alert-danger py-2 small">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="admin-emerald-btn w-100 py-3 mt-2"
            >
              {authLoading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="text-center mt-4">
            <Link to="/" className="small text-muted">
              ← Back to Ola Shai Global Services Ltd
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <div className="admin-layout">
        {/* Left Rounded White Sidebar */}
        <aside
          className={`admin-sidebar ${mobileMenuOpen ? '' : 'is-collapsed-mobile'}`}
          aria-label="Admin Navigation"
        >
          <div className="d-flex align-items-center justify-content-between px-2">
            <Link to="/" className="d-flex align-items-center gap-2 text-dark">
              <span className="admin-brand-mark">
                <img src="/img/ola-shai-one.png" alt="Ola Shai Logo" />
              </span>
              <span className="fw-bold fs-5">Ola Shai</span>
            </Link>
          </div>

          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="admin-nav-group-label">{group.label}</div>
              <div className="d-flex flex-column gap-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`admin-nav-btn ${activeTab === item.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                      setStatus({ type: '', message: '' });
                    }}
                  >
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.id === 'inbox' && totalLeads > 0 && (
                      <span className="badge-dot">{totalLeads}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="admin-sidebar-footer-card">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="admin-brand-mark" style={{ width: 32, height: 32 }}>
                <img src="/img/ola-shai-one.png" alt="" aria-hidden="true" />
              </span>
              <strong className="small">Live Website</strong>
            </div>
            <p className="small text-white-50 mb-3">
              All changes save straight to your database and update olashai.com.
            </p>
            <div className="d-flex flex-column gap-2">
              <Link to="/" className="admin-emerald-btn text-center btn-sm py-2">
                View Live Site
              </Link>
              <button
                type="button"
                className="btn btn-outline-light btn-sm rounded-pill"
                onClick={handleLogout}
              >
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="min-w-0">
          <header className="admin-header">
            <div className="d-flex align-items-center gap-3">
              <button
                type="button"
                className="admin-icon-circle d-lg-none"
                aria-label="Toggle admin menu"
                onClick={() => setMobileMenuOpen((p) => !p)}
              >
                <i className="bi bi-list fs-5" aria-hidden="true" />
              </button>
              <div>
                <h1 className="h3 mb-0 fw-bold">{activeTabLabel}</h1>
                <span className="small text-muted">{formatDashboardDate()}</span>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="admin-icon-circle"
                aria-label="Refresh analytics and data"
                title="Refresh data"
                onClick={() => loadDashboard(token)}
              >
                <i
                  className={`bi bi-arrow-clockwise ${refreshing ? 'opacity-50' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="admin-icon-circle"
                aria-label="Open inbox"
                title="Inbox & Leads"
                onClick={() => setActiveTab('inbox')}
              >
                <i className="bi bi-envelope" aria-hidden="true" />
                {totalLeads > 0 && <span className="admin-notif-dot" />}
              </button>

              <div className="admin-profile-pill">
                <span className="admin-avatar-circle">
                  {(adminUser.name || 'A').charAt(0).toUpperCase()}
                </span>
                <div className="d-none sm-d-block d-md-block lh-sm">
                  <div className="small fw-bold text-dark">{adminUser.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                    {adminUser.email}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {status.message && (
            <div
              role="status"
              aria-live="polite"
              className={`alert alert-${status.type} rounded-4 mb-3`}
            >
              {status.message}
            </div>
          )}

          <div key={activeTab} className="admin-panel-swap">
            {activeTab === 'analytics' && (
              <AdminAnalyticsView
                analytics={analytics}
                onOpenInbox={() => setActiveTab('inbox')}
              />
            )}

            {activeTab === 'company' && (
              <div className="admin-card">
                <h2 className="h5 mb-3">Company Profile &amp; Capabilities</h2>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Company Display Name</label>
                    <input
                      className="form-control"
                      value={draftSite.company.name}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, name: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Short Name</label>
                    <input
                      className="form-control"
                      value={draftSite.company.shortName}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, shortName: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label fw-semibold small">About Headline / Tagline</label>
                    <input
                      className="form-control"
                      value={draftSite.company.tagline}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, tagline: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold small">Years Experience</label>
                    <input
                      type="number"
                      className="form-control"
                      value={draftSite.company.yearsExperience}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: {
                            ...p.company,
                            yearsExperience: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Primary Phone</label>
                    <input
                      className="form-control"
                      value={draftSite.company.phone}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, phone: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Secondary Phone</label>
                    <input
                      className="form-control"
                      value={draftSite.company.phoneSecondary || ''}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, phoneSecondary: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Primary Email</label>
                    <input
                      className="form-control"
                      value={draftSite.company.email}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, email: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold small">Support Email</label>
                    <input
                      className="form-control"
                      value={draftSite.company.supportEmail}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, supportEmail: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold small">Office Address</label>
                    <input
                      className="form-control"
                      value={draftSite.company.address}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          company: { ...p.company, address: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold small">
                      Capabilities (one per line)
                    </label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={draftSite.capabilities.join('\n')}
                      onChange={(e) =>
                        setDraftSite((p) => ({
                          ...p,
                          capabilities: e.target.value.split('\n'),
                        }))
                      }
                    />
                  </div>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  className="admin-emerald-btn"
                  onClick={async () => {
                    await handleSaveSection('company', draftSite.company);
                    await handleSaveSection('capabilities', draftSite.capabilities);
                  }}
                >
                  {saving ? 'Saving...' : 'Save Company & Capabilities'}
                </button>
              </div>
            )}

            {activeTab === 'heroSlides' && (
              <div className="admin-card d-flex flex-column gap-3">
                {draftSite.heroSlides.map((slide, idx) => (
                  <div key={idx} className="border rounded-4 p-3 bg-light">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <strong>Slide #{idx + 1}</strong>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => removeListItem('heroSlides', idx)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="row g-2">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Eyebrow</label>
                        <input
                          className="form-control"
                          value={slide.eyebrow}
                          onChange={(e) =>
                            updateListItem('heroSlides', idx, 'eyebrow', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Title</label>
                        <input
                          className="form-control"
                          value={slide.title}
                          onChange={(e) =>
                            updateListItem('heroSlides', idx, 'title', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Image URL</label>
                        <input
                          className="form-control"
                          value={slide.image}
                          onChange={(e) =>
                            updateListItem('heroSlides', idx, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">CTA Label</label>
                        <input
                          className="form-control"
                          value={slide.ctaLabel}
                          onChange={(e) =>
                            updateListItem('heroSlides', idx, 'ctaLabel', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">CTA Link</label>
                        <input
                          className="form-control"
                          value={slide.ctaLink}
                          onChange={(e) =>
                            updateListItem('heroSlides', idx, 'ctaLink', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4"
                    onClick={() =>
                      addListItem('heroSlides', {
                        id: Date.now(),
                        eyebrow: 'New Highlight',
                        title: 'Industrial Engineering Excellence',
                        image: '/img/electric.jpg',
                        ctaLabel: 'Explore More',
                        ctaLink: '/service',
                      })
                    }
                  >
                    + Add Slide
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={() => handleSaveSection('heroSlides', draftSite.heroSlides)}
                  >
                    {saving ? 'Saving...' : 'Save Hero Slides'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'facts' && (
              <div className="admin-card d-flex flex-column gap-4">
                <div>
                  <h3 className="h5 mb-3">Company Milestone Stats</h3>
                  <div className="row g-3">
                    {draftSite.facts.map((fact, idx) => (
                      <div key={idx} className="col-md-6">
                        <div className="border rounded-4 p-3 bg-light">
                          <div className="row g-2">
                            <div className="col-4">
                              <label className="form-label small fw-semibold">Value</label>
                              <input
                                type="number"
                                className="form-control"
                                value={fact.value}
                                onChange={(e) =>
                                  updateListItem(
                                    'facts',
                                    idx,
                                    'value',
                                    Number(e.target.value) || 0
                                  )
                                }
                              />
                            </div>
                            <div className="col-8">
                              <label className="form-label small fw-semibold">Label</label>
                              <input
                                className="form-control"
                                value={fact.label}
                                onChange={(e) =>
                                  updateListItem('facts', idx, 'label', e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="h5 mb-3">Why Choose Us Features</h3>
                  <div className="d-flex flex-column gap-2">
                    {draftSite.features.map((feat, idx) => (
                      <div key={idx} className="border rounded-4 p-3 bg-light">
                        <div className="row g-2">
                          <div className="col-md-4">
                            <label className="form-label small fw-semibold">Title</label>
                            <input
                              className="form-control"
                              value={feat.title}
                              onChange={(e) =>
                                updateListItem('features', idx, 'title', e.target.value)
                              }
                            />
                          </div>
                          <div className="col-md-8">
                            <label className="form-label small fw-semibold">Description</label>
                            <input
                              className="form-control"
                              value={feat.description}
                              onChange={(e) =>
                                updateListItem('features', idx, 'description', e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={async () => {
                      await handleSaveSection('facts', draftSite.facts);
                      await handleSaveSection('features', draftSite.features);
                    }}
                  >
                    {saving ? 'Saving...' : 'Save Stats & Features'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="admin-card d-flex flex-column gap-3">
                {draftSite.services.map((svc, idx) => (
                  <div key={idx} className="border rounded-4 p-3 bg-light">
                    <div className="d-flex justify-content-between mb-2">
                      <strong>Service #{idx + 1}</strong>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => removeListItem('services', idx)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="row g-2">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Title</label>
                        <input
                          className="form-control"
                          value={svc.title}
                          onChange={(e) =>
                            updateListItem('services', idx, 'title', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Image URL</label>
                        <input
                          className="form-control"
                          value={svc.image}
                          onChange={(e) =>
                            updateListItem('services', idx, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Description</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          value={svc.description}
                          onChange={(e) =>
                            updateListItem('services', idx, 'description', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4"
                    onClick={() =>
                      addListItem('services', {
                        id: `service-${Date.now()}`,
                        title: 'New Engineering Service',
                        image: '/img/service-1.jpg',
                        description: 'Describe this engineering service.',
                      })
                    }
                  >
                    + Add Service
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={() => handleSaveSection('services', draftSite.services)}
                  >
                    {saving ? 'Saving...' : 'Save Services'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="admin-card d-flex flex-column gap-3">
                <div className="row g-3">
                  {draftSite.projects.map((proj, idx) => (
                    <div key={idx} className="col-md-6">
                      <div className="border rounded-4 p-3 bg-light">
                        <div className="d-flex justify-content-between mb-2">
                          <strong>Project #{idx + 1}</strong>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm rounded-pill"
                            onClick={() => removeListItem('projects', idx)}
                          >
                            Remove
                          </button>
                        </div>
                        <div className="mb-2">
                          <label className="form-label small fw-semibold">Title</label>
                          <input
                            className="form-control"
                            value={proj.title}
                            onChange={(e) =>
                              updateListItem('projects', idx, 'title', e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <label className="form-label small fw-semibold">Image URL</label>
                          <input
                            className="form-control"
                            value={proj.image}
                            onChange={(e) =>
                              updateListItem('projects', idx, 'image', e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4"
                    onClick={() =>
                      addListItem('projects', {
                        id: Date.now(),
                        title: 'New Project',
                        image: '/img/project-1.jpg',
                      })
                    }
                  >
                    + Add Project
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={() => handleSaveSection('projects', draftSite.projects)}
                  >
                    {saving ? 'Saving...' : 'Save Projects'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="admin-card d-flex flex-column gap-3">
                {draftSite.team.map((member, idx) => (
                  <div key={idx} className="border rounded-4 p-3 bg-light">
                    <div className="d-flex justify-content-between mb-2">
                      <strong>Member #{idx + 1}</strong>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => removeListItem('team', idx)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="row g-2">
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Name</label>
                        <input
                          className="form-control"
                          value={member.name}
                          onChange={(e) =>
                            updateListItem('team', idx, 'name', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Role</label>
                        <input
                          className="form-control"
                          value={member.role}
                          onChange={(e) =>
                            updateListItem('team', idx, 'role', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Photo URL</label>
                        <input
                          className="form-control"
                          value={member.image}
                          onChange={(e) =>
                            updateListItem('team', idx, 'image', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4"
                    onClick={() =>
                      addListItem('team', {
                        id: Date.now(),
                        name: 'New Team Member',
                        role: 'Engineer',
                        image: '/img/profile.png',
                        social: { facebook: '#', twitter: '#', instagram: '#' },
                      })
                    }
                  >
                    + Add Member
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={() => handleSaveSection('team', draftSite.team)}
                  >
                    {saving ? 'Saving...' : 'Save Team'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="admin-card d-flex flex-column gap-3">
                {draftSite.testimonials.map((item, idx) => (
                  <div key={idx} className="border rounded-4 p-3 bg-light">
                    <div className="d-flex justify-content-between mb-2">
                      <strong>Testimonial #{idx + 1}</strong>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => removeListItem('testimonials', idx)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="row g-2">
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Client Name</label>
                        <input
                          className="form-control"
                          value={item.name}
                          onChange={(e) =>
                            updateListItem('testimonials', idx, 'name', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Role / Title</label>
                        <input
                          className="form-control"
                          value={item.role}
                          onChange={(e) =>
                            updateListItem('testimonials', idx, 'role', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label small fw-semibold">Avatar URL</label>
                        <input
                          className="form-control"
                          value={item.image}
                          onChange={(e) =>
                            updateListItem('testimonials', idx, 'image', e.target.value)
                          }
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Quote</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          value={item.quote}
                          onChange={(e) =>
                            updateListItem('testimonials', idx, 'quote', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4"
                    onClick={() =>
                      addListItem('testimonials', {
                        id: Date.now(),
                        name: 'Client Name',
                        role: 'Client Title',
                        image: '/img/profile.png',
                        quote: 'Client review goes here.',
                      })
                    }
                  >
                    + Add Testimonial
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    className="admin-emerald-btn"
                    onClick={() =>
                      handleSaveSection('testimonials', draftSite.testimonials)
                    }
                  >
                    {saving ? 'Saving...' : 'Save Testimonials'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'theme' && (
              <form onSubmit={handleSaveTheme} className="admin-card">
                <div className="form-check form-switch fs-5 mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="theme-enabled-switch"
                    checked={draftTheme.enabled}
                    onChange={(e) =>
                      setDraftTheme((prev) => ({
                        ...prev,
                        enabled: e.target.checked,
                        activeTheme:
                          e.target.checked && prev.activeTheme === 'default'
                            ? 'christmas_newyear'
                            : prev.activeTheme,
                      }))
                    }
                  />
                  <label
                    className="form-check-label fw-semibold fs-6"
                    htmlFor="theme-enabled-switch"
                  >
                    {draftTheme.enabled
                      ? 'Seasonal Theme Enabled'
                      : 'Seasonal Theme Disabled'}
                  </label>
                </div>

                <div className="row g-3 mb-4">
                  {THEME_OPTIONS.map((option) => {
                    const selected =
                      (draftTheme.enabled ? draftTheme.activeTheme : 'default') ===
                      option.id;
                    return (
                      <div key={option.id} className="col-md-6">
                        <button
                          type="button"
                          className={`admin-theme-card h-100 ${
                            selected ? 'is-selected' : ''
                          }`}
                          onClick={() =>
                            setDraftTheme((prev) => ({
                              ...prev,
                              activeTheme: option.id,
                              enabled: option.id !== 'default',
                              bannerText: option.defaultBanner || prev.bannerText,
                            }))
                          }
                        >
                          <div className="theme-swatch-row">
                            {option.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="theme-swatch"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <div className="fw-bold text-dark mb-1">{option.name}</div>
                          <p className="small text-muted mb-0">{option.description}</p>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="theme-effects-switch"
                    checked={draftTheme.showEffects}
                    onChange={(e) =>
                      setDraftTheme((prev) => ({
                        ...prev,
                        showEffects: e.target.checked,
                      }))
                    }
                  />
                  <label
                    className="form-check-label fw-semibold"
                    htmlFor="theme-effects-switch"
                  >
                    Show animated snowfall, Christmas tree &amp; New Year sparkles
                  </label>
                </div>

                <div className="mb-4">
                  <label htmlFor="theme-banner-text" className="form-label fw-semibold">
                    Top Greeting Banner Message
                  </label>
                  <input
                    id="theme-banner-text"
                    type="text"
                    className="form-control"
                    maxLength={240}
                    value={draftTheme.bannerText}
                    onChange={(e) =>
                      setDraftTheme((prev) => ({ ...prev, bannerText: e.target.value }))
                    }
                  />
                </div>

                <button type="submit" disabled={saving} className="admin-emerald-btn">
                  {saving ? 'Saving...' : 'Save & Apply Theme'}
                </button>
              </form>
            )}

            {activeTab === 'inbox' && (
              <div className="d-flex flex-column gap-3">
                <div className="admin-card">
                  <h3 className="h5 mb-3">
                    Contact Messages ({inbox.contacts.length})
                  </h3>
                  {inbox.contacts.length === 0 ? (
                    <p className="text-muted small mb-0">No contact messages yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-sm align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                            <th>Email Sent</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {inbox.contacts.map((c) => (
                            <tr key={c.id}>
                              <td>{c.name}</td>
                              <td>{c.email}</td>
                              <td>{c.subject}</td>
                              <td className="small">{c.message}</td>
                              <td>{c.confirmation_sent ? 'Yes' : 'Saved'}</td>
                              <td className="small">{c.created_at}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="admin-card">
                  <h3 className="h5 mb-3">Quote Requests ({inbox.quotes.length})</h3>
                  {inbox.quotes.length === 0 ? (
                    <p className="text-muted small mb-0">No quote requests yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-sm align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Service</th>
                            <th>Details</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {inbox.quotes.map((q) => (
                            <tr key={q.id}>
                              <td>{q.name}</td>
                              <td>{q.email}</td>
                              <td>{q.phone}</td>
                              <td>{q.service}</td>
                              <td className="small">{q.details}</td>
                              <td className="small">{q.created_at}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="admin-card">
                  <h3 className="h5 mb-3">
                    Newsletter Subscribers ({inbox.subscribers.length})
                  </h3>
                  {inbox.subscribers.length === 0 ? (
                    <p className="text-muted small mb-0">No subscribers yet.</p>
                  ) : (
                    <ul className="list-group list-group-flush">
                      {inbox.subscribers.map((s) => (
                        <li
                          key={s.id}
                          className="list-group-item d-flex justify-content-between px-0"
                        >
                          <span>{s.email}</span>
                          <span className="small text-muted">{s.created_at}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
