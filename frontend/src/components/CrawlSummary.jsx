import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Link as LinkIcon } from 'lucide-react';

export default function CrawlSummary({ crawledUrls = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!crawledUrls || crawledUrls.length === 0) return null;

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LinkIcon size={18} color="#c8102e" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f2f3f5' }}>
            Crawled Page Inventory ({crawledUrls.length} pages)
          </h3>
        </div>
        <button
          type="button"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9aa0ab' }}
        >
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {isOpen && (
        <div style={{ marginTop: '1rem', borderTop: '1px solid #2a2e37', paddingTop: '1rem' }}>
          <div className="crawl-list">
            {crawledUrls.map((p, idx) => {
              const code = p.status_code || 0;
              let statusBg = 'rgba(34, 197, 94, 0.12)';
              let statusColor = '#22c55e';
              if (code >= 400 || p.error) {
                statusBg = 'rgba(239, 68, 68, 0.12)';
                statusColor = '#ef4444';
              } else if (code >= 300) {
                statusBg = 'rgba(90, 169, 230, 0.12)';
                statusColor = '#5aa9e6';
              }

              return (
                <div key={idx} className="crawl-item">
                  <span className="crawl-item-url" title={p.url}>
                    {p.url}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#9aa0ab' }}>
                      {p.response_time_ms}ms
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.15rem 0.45rem',
                      borderRadius: '4px',
                      background: statusBg,
                      color: statusColor
                    }}>
                      {p.error ? 'ERR' : `HTTP ${code}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
