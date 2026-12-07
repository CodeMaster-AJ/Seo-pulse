import React from 'react';
import { Check, X, FileText, Layers, ShieldAlert } from 'lucide-react';

export default function StatsOverview({ auditData }) {
  const health = auditData?.health_score || {};
  const pagesScanned = auditData?.pages_scanned || 0;
  const totalIssues = health?.total_issues || 0;
  const critical = health?.critical_count || 0;
  const high = health?.high_count || 0;
  const medium = health?.medium_count || 0;
  const low = health?.low_count || 0;

  const robotsFound = auditData?.robots_txt_found;
  const sitemapFound = auditData?.sitemap_found;

  return (
    <div className="stats-grid">
      <div className="metric-tile">
        <div className="metric-tile-title">Pages Scanned</div>
        <div className="metric-tile-value">{pagesScanned}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Crawl depth target
        </div>
      </div>

      <div className="metric-tile">
        <div className="metric-tile-title">Total Issues</div>
        <div className="metric-tile-value">{totalIssues}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Across all categories
        </div>
      </div>

      <div className="metric-tile" style={{ borderLeft: '4px solid #ff4d5e' }}>
        <div className="metric-tile-title" style={{ color: '#ff4d5e' }}>Critical</div>
        <div className="metric-tile-value" style={{ color: '#ff4d5e' }}>{critical}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Immediate action
        </div>
      </div>

      <div className="metric-tile" style={{ borderLeft: '4px solid #ff9f43' }}>
        <div className="metric-tile-title" style={{ color: '#ff9f43' }}>High</div>
        <div className="metric-tile-value" style={{ color: '#ff9f43' }}>{high}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Key optimization
        </div>
      </div>

      <div className="metric-tile" style={{ borderLeft: '4px solid #f5c542' }}>
        <div className="metric-tile-title" style={{ color: '#f5c542' }}>Medium</div>
        <div className="metric-tile-value" style={{ color: '#f5c542' }}>{medium}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Recommended
        </div>
      </div>

      <div className="metric-tile" style={{ borderLeft: '4px solid #64748b' }}>
        <div className="metric-tile-title">Low</div>
        <div className="metric-tile-value" style={{ color: '#9aa0ab' }}>{low}</div>
        <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#9aa0ab' }}>
          Minor hygiene
        </div>
      </div>

      <div className="metric-tile" style={{ gridColumn: 'span 2' }}>
        <div className="metric-tile-title">Crawl Directives</div>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            fontSize: '0.8rem',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            background: robotsFound ? 'rgba(34, 197, 94, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            color: robotsFound ? '#22c55e' : '#ef4444',
            border: `1px solid ${robotsFound ? 'rgba(34, 197, 94, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`
          }}>
            {robotsFound ? <Check size={13} /> : <X size={13} />}
            robots.txt: {robotsFound ? 'Detected' : 'Missing'}
          </span>

          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            fontSize: '0.8rem',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            background: sitemapFound ? 'rgba(34, 197, 94, 0.12)' : 'rgba(245, 158, 11, 0.12)',
            color: sitemapFound ? '#22c55e' : '#f59e0b',
            border: `1px solid ${sitemapFound ? 'rgba(34, 197, 94, 0.35)' : 'rgba(245, 158, 11, 0.35)'}`
          }}>
            {sitemapFound ? <Check size={13} /> : <X size={13} />}
            sitemap.xml: {sitemapFound ? 'Detected' : 'Missing'}
          </span>
        </div>
      </div>
    </div>
  );
}
