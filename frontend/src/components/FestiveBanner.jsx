const DEFAULT_MESSAGES = {
  christmas: 'Merry Christmas from Ola Shai Global Services Ltd! Wishing you joy, peace & reliable power.',
  newyear: 'Happy New Year from Ola Shai Global Services Ltd! Powering your biggest projects ahead.',
  christmas_newyear:
    'Season’s Greetings! Merry Christmas & Happy New Year from Ola Shai Global Services Ltd.',
};

export default function FestiveBanner({ themeConfig }) {
  if (!themeConfig.enabled || themeConfig.activeTheme === 'default') {
    return null;
  }

  const mode = themeConfig.activeTheme;
  const text =
    (themeConfig.bannerText || '').trim() ||
    DEFAULT_MESSAGES[mode] ||
    DEFAULT_MESSAGES.christmas_newyear;

  const badgeLabel =
    mode === 'christmas'
      ? 'Christmas'
      : mode === 'newyear'
        ? 'Happy New Year'
        : 'Christmas & New Year';

  return (
    <div className={`festive-banner festive-banner--${mode}`} role="region" aria-label="Seasonal greeting">
      <div className="container d-flex flex-wrap align-items-center justify-content-center gap-2 text-center py-2">
        <span className="festive-banner-pill">{badgeLabel}</span>
        <span className="festive-banner-text">{text}</span>
      </div>
    </div>
  );
}
