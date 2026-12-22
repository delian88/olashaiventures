import { useState } from 'react';
import usePageSeo from '../hooks/usePageSeo';
import PageHeader from '../components/PageHeader';
import { saveThemeConfig } from '../services/api';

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

const DEFAULT_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'olashai-admin-2026';

export default function AdminPage({ themeConfig, onUpdateTheme }) {
  usePageSeo({
    title: 'Admin Theme Control — Ola Shai Global Services Ltd',
    description: 'Manage seasonal Christmas and New Year themes for Ola Shai Global Services Ltd.',
    path: '/admin',
    robots: 'noindex, nofollow',
  });

  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState('');

  const [draft, setDraft] = useState(themeConfig);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  function handleUnlock(e) {
    e.preventDefault();
    setAuthError('');
    if (!passcode.trim()) {
      setAuthError('Please enter the admin passcode.');
      return;
    }
    if (passcode.trim() !== DEFAULT_PASSCODE) {
      setAuthError('Incorrect admin passcode.');
      return;
    }
    setDraft(themeConfig);
    setUnlocked(true);
  }

  function selectTheme(option) {
    setDraft((prev) => ({
      ...prev,
      activeTheme: option.id,
      enabled: option.id !== 'default',
      bannerText: option.defaultBanner || prev.bannerText,
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });

    // Apply immediately in UI & localStorage
    onUpdateTheme(draft);

    const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
    const useBackend =
      Boolean(apiBase) || import.meta.env.VITE_ENABLE_API_HYDRATION === 'true';

    if (useBackend) {
      try {
        const res = await saveThemeConfig(draft, passcode.trim());
        if (res.data) {
          onUpdateTheme(res.data);
          setDraft(res.data);
        }
        setStatus({
          type: 'success',
          message: 'Theme settings saved to PHP backend and applied site-wide.',
        });
      } catch (err) {
        setStatus({
          type: 'warning',
          message: `Applied locally, but backend sync failed: ${err.message}`,
        });
      } finally {
        setSaving(false);
      }
      return;
    }

    setSaving(false);
    setStatus({
      type: 'success',
      message: 'Theme settings saved and applied immediately!',
    });
  }

  return (
    <>
      <PageHeader title="Admin Theme Control" />

      <section className="py-5">
        <div className="container" style={{ maxWidth: '880px' }}>
          {!unlocked ? (
            <div className="contact-form-panel mx-auto" style={{ maxWidth: '480px' }}>
              <span className="section-eyebrow">Admin Access</span>
              <h2 className="h3 mb-2">Manage Seasonal Themes</h2>
              <p className="small mb-4">
                Enter your admin passcode to enable, switch, or disable Christmas and
                New Year themes.
              </p>

              <form onSubmit={handleUnlock} noValidate>
                <div className="mb-3">
                  <label htmlFor="admin-passcode" className="form-label fw-semibold">
                    Admin Passcode
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    className="form-control"
                    autoComplete="current-password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter admin passcode"
                    required
                  />
                  {authError && <div className="text-danger small mt-1">{authError}</div>}
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2">
                  Unlock Theme Settings
                </button>
              </form>
            </div>
          ) : (
            <form onSubmit={handleSave} className="contact-form-panel">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-4 mb-4 border-bottom">
                <div>
                  <span className="section-eyebrow mb-1">Seasonal Theme Manager</span>
                  <h2 className="h3 mb-0">Christmas &amp; New Year Themes</h2>
                </div>

                <div className="form-check form-switch fs-5 mb-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="theme-enabled-switch"
                    checked={draft.enabled}
                    onChange={(e) =>
                      setDraft((prev) => ({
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
                    {draft.enabled ? 'Seasonal Theme Enabled' : 'Seasonal Theme Disabled'}
                  </label>
                </div>
              </div>

              <div className="row g-3 mb-4">
                {THEME_OPTIONS.map((option) => {
                  const selected =
                    (draft.enabled ? draft.activeTheme : 'default') === option.id;
                  return (
                    <div key={option.id} className="col-md-6">
                      <button
                        type="button"
                        className={`admin-theme-card h-100 ${
                          selected ? 'is-selected' : ''
                        }`}
                        onClick={() => selectTheme(option)}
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

              <div className="mb-4">
                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="theme-effects-switch"
                    checked={draft.showEffects}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, showEffects: e.target.checked }))
                    }
                  />
                  <label className="form-check-label fw-semibold" htmlFor="theme-effects-switch">
                    Show animated snowfall &amp; New Year golden sparkles
                  </label>
                </div>

                <label htmlFor="theme-banner-text" className="form-label fw-semibold">
                  Top Greeting Banner Message
                </label>
                <input
                  id="theme-banner-text"
                  type="text"
                  className="form-control"
                  maxLength={240}
                  value={draft.bannerText}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, bannerText: e.target.value }))
                  }
                  placeholder="Enter seasonal greeting message"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`alert mb-4 ${
                    status.type === 'success' ? 'alert-success' : 'alert-warning'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center">
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={() => {
                    const reset = {
                      ...draft,
                      enabled: false,
                      activeTheme: 'default',
                    };
                    setDraft(reset);
                    onUpdateTheme(reset);
                    setStatus({
                      type: 'success',
                      message: 'Seasonal theme disabled. Standard brand theme restored.',
                    });
                  }}
                >
                  Disable Theme Now
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary px-5 py-2"
                >
                  {saving ? 'Saving...' : 'Save & Apply Theme'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
