import React from 'react';

const Dashboard = ({ jobs }) => {
  // Counts per status
  const counts = {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0
  };

  jobs.forEach(job => {
    if (counts[job.status] !== undefined) {
      counts[job.status]++;
    }
  });

  const total = jobs.length;

  // Calculate percentages for the distribution bar
  const pct = (status) => {
    if (total === 0) return 0;
    return Math.round((counts[status] / total) * 100);
  };

  // Advanced Metric: Conversion Rate (Interview + Offer) / Total
  const successRate = total > 0 
    ? Math.round(((counts.Interview + counts.Offer) / total) * 100) 
    : 0;

  return (
    <div className="dashboard-container">
      <div className="dashboard-grid">
        {/* Total Applications Card */}
        <div className="metric-card total-card">
          <div className="metric-header">
            <span>Total Applications</span>
            <span className="metric-icon">📁</span>
          </div>
          <div className="metric-value">{total}</div>
          <p className="metric-subtext">Active applications tracked</p>
        </div>

        {/* Applied Card */}
        <div className="metric-card status-card status-applied">
          <div className="metric-header">
            <span>Applied</span>
            <span className="metric-badge badge-applied">{counts.Applied}</span>
          </div>
          <div className="metric-value">{counts.Applied}</div>
          <div className="progress-mini-bar">
            <div className="progress-mini-fill" style={{ width: `${pct('Applied')}%` }}></div>
          </div>
          <p className="metric-subtext">{pct('Applied')}% of pipeline</p>
        </div>

        {/* Interview Card */}
        <div className="metric-card status-card status-interview">
          <div className="metric-header">
            <span>Interviews</span>
            <span className="metric-badge badge-interview">{counts.Interview}</span>
          </div>
          <div className="metric-value">{counts.Interview}</div>
          <div className="progress-mini-bar">
            <div className="progress-mini-fill" style={{ width: `${pct('Interview')}%` }}></div>
          </div>
          <p className="metric-subtext">{pct('Interview')}% of pipeline</p>
        </div>

        {/* Offer Card */}
        <div className="metric-card status-card status-offer">
          <div className="metric-header">
            <span>Offers</span>
            <span className="metric-badge badge-offer">{counts.Offer}</span>
          </div>
          <div className="metric-value">{counts.Offer}</div>
          <div className="progress-mini-bar">
            <div className="progress-mini-fill" style={{ width: `${pct('Offer')}%` }}></div>
          </div>
          <p className="metric-subtext">{pct('Offer')}% success rate</p>
        </div>

        {/* Rejected Card */}
        <div className="metric-card status-card status-rejected">
          <div className="metric-header">
            <span>Rejected</span>
            <span className="metric-badge badge-rejected">{counts.Rejected}</span>
          </div>
          <div className="metric-value">{counts.Rejected}</div>
          <div className="progress-mini-bar">
            <div className="progress-mini-fill" style={{ width: `${pct('Rejected')}%` }}></div>
          </div>
          <p className="metric-subtext">{pct('Rejected')}% of pipeline</p>
        </div>

        {/* Positive Response Rate Card */}
        <div className="metric-card success-rate-card">
          <div className="metric-header">
            <span>Positive Outcome Rate</span>
            <span className="metric-icon">📈</span>
          </div>
          <div className="metric-value">{successRate}%</div>
          <p className="metric-subtext">Interviews + Offers ratio</p>
        </div>
      </div>

      {/* Pipeline Distribution visual bar */}
      {total > 0 && (
        <div className="pipeline-bar-section">
          <h3>Application Pipeline Distribution</h3>
          <div className="pipeline-bar">
            {counts.Applied > 0 && (
              <div 
                className="pipeline-segment seg-applied" 
                style={{ width: `${pct('Applied')}%` }}
                title={`Applied: ${counts.Applied} (${pct('Applied')}%)`}
              >
                {pct('Applied') >= 10 && `Applied (${pct('Applied')}%)`}
              </div>
            )}
            {counts.Interview > 0 && (
              <div 
                className="pipeline-segment seg-interview" 
                style={{ width: `${pct('Interview')}%` }}
                title={`Interview: ${counts.Interview} (${pct('Interview')}%)`}
              >
                {pct('Interview') >= 10 && `Interview (${pct('Interview')}%)`}
              </div>
            )}
            {counts.Offer > 0 && (
              <div 
                className="pipeline-segment seg-offer" 
                style={{ width: `${pct('Offer')}%` }}
                title={`Offer: ${counts.Offer} (${pct('Offer')}%)`}
              >
                {pct('Offer') >= 10 && `Offer (${pct('Offer')}%)`}
              </div>
            )}
            {counts.Rejected > 0 && (
              <div 
                className="pipeline-segment seg-rejected" 
                style={{ width: `${pct('Rejected')}%` }}
                title={`Rejected: ${counts.Rejected} (${pct('Rejected')}%)`}
              >
                {pct('Rejected') >= 10 && `Rejected (${pct('Rejected')}%)`}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
