/**
 * Reusable KPI Stat Pads and SVG Data Visualizations for Hotel Admin & Super Admin Dashboards.
 */

export function StatPad({ label, value, subtext, badge, tone = 'brand', icon }) {
  return (
    <article className={`stat-pad stat-tone-${tone}`}>
      <div className="stat-pad-top">
        <span className="stat-label">{label}</span>
        {icon && (
          <span className="stat-icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-pad-bottom">
        {badge && <span className="stat-badge">{badge}</span>}
        {subtext && <span className="stat-subtext">{subtext}</span>}
      </div>
    </article>
  );
}

export function RevenueBarChart({ title, subtitle, data, valuePrefix = '$' }) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <section className="chart-card" aria-label={title}>
      <div className="chart-header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="field-hint">{subtitle}</p>}
        </div>
      </div>

      <div className="bar-chart-grid">
        {data.map((item) => {
          const pct = Math.max(8, Math.round((item.value / maxVal) * 100));
          return (
            <div key={item.label} className="bar-column">
              <span className="bar-value">
                {valuePrefix}
                {item.value.toLocaleString()}
              </span>
              <div className="bar-track" title={`${item.label}: ${valuePrefix}${item.value}`}>
                <div className="bar-fill" style={{ blockSize: `${pct}%` }} />
              </div>
              <span className="bar-label" title={item.label}>
                {item.shortLabel || item.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const DONUT_PALETTE = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#db2777'];

export function DistributionDonutChart({ title, subtitle, segments, centerLabel }) {
  const total = segments.reduce((sum, seg) => sum + seg.value, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <section className="chart-card" aria-label={title}>
      <div className="chart-header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="field-hint">{subtitle}</p>}
        </div>
      </div>

      {total === 0 ? (
        <div className="empty-state">No data available yet.</div>
      ) : (
        <div className="donut-layout">
          <div className="donut-svg-wrap">
            <svg viewBox="0 0 140 140" className="donut-svg" role="img" aria-label={title}>
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="var(--bg-elevated)"
                strokeWidth="16"
              />
              {segments.map((seg, idx) => {
                const fraction = seg.value / total;
                const dashLen = fraction * circumference;
                const dashArray = `${dashLen} ${circumference - dashLen}`;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += dashLen;
                const color = DONUT_PALETTE[idx % DONUT_PALETTE.length];
                return (
                  <circle
                    key={seg.label}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="16"
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    transform="rotate(-90 70 70)"
                  />
                );
              })}
            </svg>
            <div className="donut-center">
              <strong>{centerLabel ?? total}</strong>
              <span>Total</span>
            </div>
          </div>

          <ul className="donut-legend">
            {segments.map((seg, idx) => {
              const pct = Math.round((seg.value / total) * 100);
              const color = DONUT_PALETTE[idx % DONUT_PALETTE.length];
              return (
                <li key={seg.label} className="legend-row">
                  <span className="legend-swatch" style={{ backgroundColor: color }} />
                  <span className="legend-name">{seg.label}</span>
                  <span className="legend-val">
                    {seg.displayValue ?? seg.value} ({pct}%)
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
