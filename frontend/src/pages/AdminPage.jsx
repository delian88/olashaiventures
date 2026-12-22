import { useEffect, useState } from 'react';
import usePageSeo from '../hooks/usePageSeo';
import PageHeader from '../components/PageHeader';
import {
  adminLogin,
  adminLogout,
  fetchAdminDashboard,
  saveAdminSection,
  saveThemeConfig,
} from '../services/api';

const TOKEN_KEY = 'olashai_admin_token';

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

const TABS = [
  { id: 'company', label: 'Company & Contact' },
  { id: 'heroSlides', label: 'Hero Slides' },
  { id: 'facts', label: 'Stats & Features' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'team', label: 'Team' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'theme', label: 'Seasonal Themes' },
  { id: 'inbox', label: 'Inbox & Leads' },
];

export default function AdminPage({
  siteData,
  onUpdateSiteData,
  themeConfig,
  onUpdateTheme,
}) {
  usePageSeo({
    title: 'Admin CMS — Ola Shai Global Services Ltd',
    description: 'Manage all website sections, leads, and seasonal themes.',
    path: '/admin',
    robots: 'noindex, nofollow',
  });

  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [adminUser, setAdminUser] = useState(null);
  const [email, setEmail] = useState('info@olashai.com');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('company');
  const [draftSite, setDraftSite] = useState(siteData);
  const [draftTheme, setDraftTheme] = useState(themeConfig);
  const [inbox, setInbox] = useState({ contacts: [], quotes: [], subscribers: [] });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    setDraftSite(siteData);
  }, [siteData]);

  useEffect(() => {
    setDraftTheme(themeConfig);
  }, [themeConfig]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    fetchAdminDashboard(token)
      .then((data) => {
        if (!active) return;
        setAdminUser(data.admin);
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
      })
      .catch(() => {
        if (!active) return;
        sessionStorage.removeItem(TOKEN_KEY);
        setToken('');
        setAdminUser(null);
      });
    return () => {
      active = false;
    };
  }, [token]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const data = await adminLogin(email.trim(), password);
      sessionStorage.setItem(TOKEN_KEY, data.token);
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
    sessionStorage.removeItem(TOKEN_KEY);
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

  return (
    <>
      <PageHeader title="Admin CMS Panel" />

      <section className="py-5">
        <div className="container">
          {!token || !adminUser ? (
            <div className="contact-form-panel mx-auto" style={{ maxWidth: '460px' }}>
              <span className="section-eyebrow">Admin Sign In</span>
              <h2 className="h3 mb-2">Website Management</h2>
              <p className="small mb-4">
                Sign in with your administrator email and password to edit all website
                sections, view inquiries, and manage themes.
              </p>

              <form onSubmit={handleLogin} noValidate>
                <div className="mb-3">
                  <label htmlFor="admin-email" className="form-label fw-semibold">
                    Admin Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    className="form-control"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="admin-password" className="form-label fw-semibold">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    className="form-control"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    required
                  />
                </div>
                {authError && (
                  <div role="alert" className="alert alert-danger py-2 small">
                    {authError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="btn btn-primary w-100 py-2"
                >
                  {authLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="contact-form-panel">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-4 border-bottom">
                <div>
                  <span className="section-eyebrow mb-1">Database CMS</span>
                  <h2 className="h4 mb-0">
                    Signed in as {adminUser.email}
                  </h2>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm px-3"
                  onClick={handleLogout}
                >
                  Sign Out
                </button>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4" role="tablist">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`btn btn-sm px-3 py-2 ${
                      activeTab === tab.id ? 'btn-primary' : 'btn-light text-dark'
                    }`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setStatus({ type: '', message: '' });
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`alert alert-${status.type} mb-4`}
                >
                  {status.message}
                </div>
              )}

              {/* COMPANY & CAPABILITIES */}
              {activeTab === 'company' && (
                <div className="d-flex flex-column gap-4">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Company Display Name</label>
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
                      <label className="form-label fw-semibold">Short Name</label>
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
                      <label className="form-label fw-semibold">About Headline / Tagline</label>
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
                      <label className="form-label fw-semibold">Years Experience</label>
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
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Phone</label>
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
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Primary Email</label>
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
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Support Email</label>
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
                      <label className="form-label fw-semibold">Office Address</label>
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
                      <label className="form-label fw-semibold">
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
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={saving}
                      className="btn btn-primary px-4"
                      onClick={async () => {
                        await handleSaveSection('company', draftSite.company);
                        await handleSaveSection('capabilities', draftSite.capabilities);
                      }}
                    >
                      {saving ? 'Saving...' : 'Save Company & Capabilities'}
                    </button>
                  </div>
                </div>
              )}

              {/* HERO SLIDES */}
              {activeTab === 'heroSlides' && (
                <div className="d-flex flex-column gap-3">
                  {draftSite.heroSlides.map((slide, idx) => (
                    <div key={idx} className="border rounded-3 p-3 bg-light">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <strong>Slide #{idx + 1}</strong>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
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
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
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
                      className="btn btn-primary px-4"
                      onClick={() => handleSaveSection('heroSlides', draftSite.heroSlides)}
                    >
                      {saving ? 'Saving...' : 'Save Hero Slides'}
                    </button>
                  </div>
                </div>
              )}

              {/* FACTS & FEATURES */}
              {activeTab === 'facts' && (
                <div className="d-flex flex-column gap-4">
                  <div>
                    <h3 className="h5 mb-3">Company Milestone Stats</h3>
                    <div className="row g-3">
                      {draftSite.facts.map((fact, idx) => (
                        <div key={idx} className="col-md-6">
                          <div className="border rounded-3 p-3 bg-light">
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
                        <div key={idx} className="border rounded-3 p-3 bg-light">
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
                                  updateListItem(
                                    'features',
                                    idx,
                                    'description',
                                    e.target.value
                                  )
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
                      className="btn btn-primary px-4"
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

              {/* SERVICES */}
              {activeTab === 'services' && (
                <div className="d-flex flex-column gap-3">
                  {draftSite.services.map((svc, idx) => (
                    <div key={idx} className="border rounded-3 p-3 bg-light">
                      <div className="d-flex justify-content-between mb-2">
                        <strong>Service #{idx + 1}</strong>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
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
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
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
                      className="btn btn-primary px-4"
                      onClick={() => handleSaveSection('services', draftSite.services)}
                    >
                      {saving ? 'Saving...' : 'Save Services'}
                    </button>
                  </div>
                </div>
              )}

              {/* PROJECTS */}
              {activeTab === 'projects' && (
                <div className="d-flex flex-column gap-3">
                  <div className="row g-3">
                    {draftSite.projects.map((proj, idx) => (
                      <div key={idx} className="col-md-6">
                        <div className="border rounded-3 p-3 bg-light">
                          <div className="d-flex justify-content-between mb-2">
                            <strong>Project #{idx + 1}</strong>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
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
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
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
                      className="btn btn-primary px-4"
                      onClick={() => handleSaveSection('projects', draftSite.projects)}
                    >
                      {saving ? 'Saving...' : 'Save Projects'}
                    </button>
                  </div>
                </div>
              )}

              {/* TEAM */}
              {activeTab === 'team' && (
                <div className="d-flex flex-column gap-3">
                  {draftSite.team.map((member, idx) => (
                    <div key={idx} className="border rounded-3 p-3 bg-light">
                      <div className="d-flex justify-content-between mb-2">
                        <strong>Member #{idx + 1}</strong>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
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
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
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
                      className="btn btn-primary px-4"
                      onClick={() => handleSaveSection('team', draftSite.team)}
                    >
                      {saving ? 'Saving...' : 'Save Team'}
                    </button>
                  </div>
                </div>
              )}

              {/* TESTIMONIALS */}
              {activeTab === 'testimonials' && (
                <div className="d-flex flex-column gap-3">
                  {draftSite.testimonials.map((item, idx) => (
                    <div key={idx} className="border rounded-3 p-3 bg-light">
                      <div className="d-flex justify-content-between mb-2">
                        <strong>Testimonial #{idx + 1}</strong>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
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
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary"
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
                      className="btn btn-primary px-4"
                      onClick={() =>
                        handleSaveSection('testimonials', draftSite.testimonials)
                      }
                    >
                      {saving ? 'Saving...' : 'Save Testimonials'}
                    </button>
                  </div>
                </div>
              )}

              {/* SEASONAL THEMES */}
              {activeTab === 'theme' && (
                <form onSubmit={handleSaveTheme}>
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

                  <button type="submit" disabled={saving} className="btn btn-primary px-5">
                    {saving ? 'Saving...' : 'Save & Apply Theme'}
                  </button>
                </form>
              )}

              {/* INBOX & LEADS */}
              {activeTab === 'inbox' && (
                <div className="d-flex flex-column gap-4">
                  <div>
                    <h3 className="h5 mb-3">
                      Contact Messages ({inbox.contacts.length})
                    </h3>
                    {inbox.contacts.length === 0 ? (
                      <p className="text-muted small">No contact messages yet.</p>
                    ) : (
                      <div className="table-responsive">
                        <table className="table table-sm align-middle">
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

                  <div>
                    <h3 className="h5 mb-3">Quote Requests ({inbox.quotes.length})</h3>
                    {inbox.quotes.length === 0 ? (
                      <p className="text-muted small">No quote requests yet.</p>
                    ) : (
                      <div className="table-responsive">
                        <table className="table table-sm align-middle">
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

                  <div>
                    <h3 className="h5 mb-3">
                      Newsletter Subscribers ({inbox.subscribers.length})
                    </h3>
                    {inbox.subscribers.length === 0 ? (
                      <p className="text-muted small">No subscribers yet.</p>
                    ) : (
                      <ul className="list-group">
                        {inbox.subscribers.map((s) => (
                          <li
                            key={s.id}
                            className="list-group-item d-flex justify-content-between"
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
          )}
        </div>
      </section>
    </>
  );
}
