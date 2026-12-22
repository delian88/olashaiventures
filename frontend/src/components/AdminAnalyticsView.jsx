const PIE_COLORS = ['#064728', '#0D7A44', '#16A34A', '#34D399', '#86EFAC'];

function buildPieSlices(items) {
  const total = items.reduce((sum, item) => sum + item.views, 0);
  if (total === 0) {
    return [{ path: 'M 100 100 m -82 0 a 82 82 0 1 0 164 0 a 82 82 0 1 0 -164 0', color: '#064728' }];
  }

  let cumulative = -Math.PI / 2;
  return items.map((item, idx) => {
    const angle = (item.views / total) * Math.PI * 2;
    if (angle >= Math.PI * 1.999) {
      return {
        path: 'M 100 100 m -82 0 a 82 82 0 1 0 164 0 a 82 82 0 1 0 -164 0',
        color: PIE_COLORS[idx % PIE_COLORS.length],
      };
    }
    const x1 = 100 + 82 * Math.cos(cumulative);
    const y1 = 100 + 82 * Math.sin(cumulative);
    cumulative += angle;
    const x2 = 100 + 82 * Math.cos(cumulative);
    const y2 = 100 + 82 * Math.sin(cumulative);
    const largeArc = angle > Math.PI ? 1 : 0;
    return {
      path: `M 100 100 L ${x1.toFixed(1)} ${y1.toFixed(1)} A 82 82 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
      color: PIE_COLORS[idx % PIE_COLORS.length],
    };
  });
}

export default function AdminAnalyticsView({ analytics, onOpenInbox }) {
  const summary = analytics?.summary || {
    totalViews: 0,
    uniqueVisitors: 0,
    todayViews: 0,
    totalLeads: 0,
    contactsCount: 0,
    quotesCount: 0,
    subscribersCount: 0,
  };

  const dailySeries = analytics?.dailySeries || [];
  const pageBreakdown = analytics?.pageBreakdown || [];
  const deviceBreakdown = analytics?.deviceBreakdown || [];
  const sourceBreakdown = analytics?.sourceBreakdown || [];

  const maxBar = Math.max(
    1,
    ...dailySeries.map((d) => Math.max(d.views, d.visitors))
  );

  const pieSlices = buildPieSlices(pageBreakdown);
  const topThreeDevices = [
    deviceBreakdown[0] || { label: 'Desktop', percent: 0, count: 0 },
    deviceBreakdown[1] || { label: 'Mobile', percent: 0, count: 0 },
    deviceBreakdown[2] || { label: 'Tablet', percent: 0, count: 0 },
  ];

  return (
    <div className="admin-analytics-grid">
      {/* Left column: 2x2 KPIs + Wide Bar Chart */}
      <div className="d-flex flex-column gap-3">
        <div className="admin-kpi-grid">
          <div
            className="admin-card admin-kpi-featured"
            style={{ '--stagger': '40ms' }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="admin-kpi-icon">
                <i className="bi bi-eye-fill" aria-hidden="true" />
              </div>
              <span className="admin-trend-pill">+{summary.todayViews} today</span>
            </div>
            <div className="small opacity-75 mb-1">Total Page Views</div>
            <div className="d-flex align-items-end justify-content-between gap-2">
              <div className="admin-kpi-value">
                {summary.totalViews.toLocaleString()}
              </div>
              <span className="small opacity-75 text-end">All tracked visits</span>
            </div>
          </div>

          <div className="admin-card" style={{ '--stagger': '90ms' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="admin-kpi-icon">
                <i className="bi bi-people-fill" aria-hidden="true" />
              </div>
              <span className="admin-trend-pill">Live</span>
            </div>
            <div className="small text-muted mb-1">Unique Visitors</div>
            <div className="d-flex align-items-end justify-content-between gap-2">
              <div className="admin-kpi-value">
                {summary.uniqueVisitors.toLocaleString()}
              </div>
              <span className="small text-muted text-end">Daily hashed visitors</span>
            </div>
          </div>

          <div
            className="admin-card"
            style={{ '--stagger': '140ms', cursor: 'pointer' }}
            onClick={onOpenInbox}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="admin-kpi-icon">
                <i className="bi bi-chat-left-text-fill" aria-hidden="true" />
              </div>
              <span className="admin-trend-pill admin-trend-pill--neutral">
                {summary.contactsCount} msg · {summary.quotesCount} quotes
              </span>
            </div>
            <div className="small text-muted mb-1">Inquiries &amp; Quote Leads</div>
            <div className="d-flex align-items-end justify-content-between gap-2">
              <div className="admin-kpi-value">
                {summary.totalLeads.toLocaleString()}
              </div>
              <span className="small text-muted text-end">View inbox →</span>
            </div>
          </div>

          <div className="admin-card" style={{ '--stagger': '190ms' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="admin-kpi-icon">
                <i className="bi bi-envelope-check-fill" aria-hidden="true" />
              </div>
              <span className="admin-trend-pill">Active</span>
            </div>
            <div className="small text-muted mb-1">Newsletter Subscribers</div>
            <div className="d-flex align-items-end justify-content-between gap-2">
              <div className="admin-kpi-value">
                {summary.subscribersCount.toLocaleString()}
              </div>
              <span className="small text-muted text-end">Email audience</span>
            </div>
          </div>
        </div>

        {/* Bottom-left wide bar chart */}
        <div className="admin-card" style={{ '--stagger': '240ms' }}>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <h3 className="h5 mb-0">Visitor Traffic</h3>
              <span className="small text-muted">
                Last 7 days page views vs unique visitors
              </span>
            </div>
            <div className="d-flex align-items-center gap-3 small">
              <span className="d-inline-flex align-items-center gap-1">
                <span
                  className="rounded-circle d-inline-block"
                  style={{ width: 10, height: 10, background: '#0FA958' }}
                />
                Unique Visitors
              </span>
              <span className="d-inline-flex align-items-center gap-1">
                <span
                  className="rounded-circle d-inline-block"
                  style={{ width: 10, height: 10, background: '#064728' }}
                />
                Page Views
              </span>
            </div>
          </div>

          <div className="admin-barchart">
            {dailySeries.map((day, idx) => {
              const visitorsPct = Math.max(8, Math.round((day.visitors / maxBar) * 100));
              const viewsPct = Math.max(10, Math.round((day.views / maxBar) * 100));
              return (
                <div key={day.date} className="admin-bar-group">
                  <div className="admin-bar-pair" title={`${day.date}: ${day.views} views, ${day.visitors} visitors`}>
                    <div
                      className="admin-bar admin-bar--light"
                      style={{
                        height: `${visitorsPct}%`,
                        '--bar-delay': `${idx * 70}ms`,
                      }}
                    />
                    <div
                      className="admin-bar admin-bar--dark"
                      style={{
                        height: `${viewsPct}%`,
                        '--bar-delay': `${idx * 70 + 90}ms`,
                      }}
                    />
                  </div>
                  <span className="small text-muted fw-semibold">{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right column: Tall Page Statistic Pie + Audience/Device Mix */}
      <div className="d-flex flex-column gap-3">
        <div
          className="admin-card admin-stat-gradient-card"
          style={{ '--stagger': '160ms' }}
        >
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h3 className="h5 mb-0">Page Statistics</h3>
              <span className="small text-muted">Track most visited pages</span>
            </div>
            <span className="badge rounded-pill bg-white text-dark px-3 py-2 shadow-sm">
              All Time
            </span>
          </div>

          <div className="d-flex justify-content-center my-3">
            <svg viewBox="0 0 200 200" width="188" height="188" role="img" aria-label="Traffic share by page">
              {pieSlices.map((slice, idx) => (
                <path
                  key={idx}
                  d={slice.path}
                  fill={slice.color}
                  stroke="#EAF3EC"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          <div className="d-flex flex-column gap-2 mt-2">
            {pageBreakdown.length === 0 ? (
              <p className="small text-muted text-center mb-0">
                Browse the public site to record live visitor metrics.
              </p>
            ) : (
              pageBreakdown.map((item, idx) => (
                <div
                  key={item.path}
                  className="d-flex justify-content-between align-items-center py-1"
                >
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="rounded-circle d-inline-block"
                      style={{
                        width: 10,
                        height: 10,
                        background: PIE_COLORS[idx % PIE_COLORS.length],
                      }}
                    />
                    <span className="small fw-semibold text-dark">{item.label}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="small fw-bold text-dark">{item.views}</span>
                    <span className="admin-trend-pill">{item.percent}%</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="admin-card" style={{ '--stagger': '280ms' }}>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h3 className="h5 mb-0">Visitor Devices &amp; Sources</h3>
              <span className="small text-muted">Breakdown of site visitors</span>
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <div className="admin-bubble-stage">
              <div className="admin-bubble admin-bubble--lg" style={{ '--stagger': '100ms' }}>
                {topThreeDevices[0].percent}%
              </div>
              <div className="admin-bubble admin-bubble--md" style={{ '--stagger': '180ms' }}>
                {topThreeDevices[1].percent}%
              </div>
              <div className="admin-bubble admin-bubble--sm" style={{ '--stagger': '260ms' }}>
                {topThreeDevices[2].percent}%
              </div>
            </div>

            <div className="flex-grow-1 d-flex flex-column gap-2" style={{ minWidth: '130px' }}>
              {(sourceBreakdown.length > 0 ? sourceBreakdown : topThreeDevices).map(
                (entry) => (
                  <div key={entry.label}>
                    <div className="d-flex justify-content-between small mb-1">
                      <span className="fw-semibold text-dark">{entry.label}</span>
                      <span className="text-muted">{entry.percent}%</span>
                    </div>
                    <div className="admin-progress-track">
                      <div
                        className="admin-progress-fill"
                        style={{ width: `${Math.max(4, entry.percent)}%` }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
