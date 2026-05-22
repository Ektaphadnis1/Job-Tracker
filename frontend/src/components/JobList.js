import React, { useState } from 'react';

const JobList = ({ jobs, onEdit, onDelete, onStatusChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');
  const [expandedNotes, setExpandedNotes] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Toggle notes expansion
  const toggleNotes = (id) => {
    setExpandedNotes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Helper: Format Date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Helper: Format Salary
  const formatSalary = (amount) => {
    if (amount === null || amount === undefined) return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Filtering and searching logic
  const filteredJobs = jobs
    .filter(job => {
      const matchSearch = 
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.role.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchStatus = statusFilter === 'All' || job.status === statusFilter;
      
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.dateApplied) - new Date(a.dateApplied);
      }
      if (sortBy === 'date-asc') {
        return new Date(a.dateApplied) - new Date(b.dateApplied);
      }
      if (sortBy === 'company-asc') {
        return a.company.localeCompare(b.company);
      }
      if (sortBy === 'salary-desc') {
        return (b.salary || 0) - (a.salary || 0);
      }
      return 0;
    });

  return (
    <div className="job-list-section">
      <div className="list-controls-bar">
        {/* Search */}
        <div className="control-group search-group">
          <label htmlFor="search-input">Search Applications</label>
          <input
            id="search-input"
            type="text"
            placeholder="Search by company or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Status Filter */}
        <div className="control-group">
          <label htmlFor="filter-select">Status Filter</label>
          <select
            id="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Sort By */}
        <div className="control-group">
          <label htmlFor="sort-select">Sort By</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="date-desc">Date Applied (Newest)</option>
            <option value="date-asc">Date Applied (Oldest)</option>
            <option value="company-asc">Company Name (A-Z)</option>
            <option value="salary-desc">Highest Salary</option>
          </select>
        </div>
      </div>

      {/* Grid of Applications */}
      {filteredJobs.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-icon">🔍</div>
          <h3>No applications found</h3>
          <p>
            {jobs.length === 0 
              ? "Your pipeline is empty! Use the form above to log your first job application."
              : "No applications match your current filters. Try resetting search or status dropdowns."}
          </p>
        </div>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.map((job) => {
            const isConfirmingDelete = confirmDeleteId === job._id;
            const isNotesExpanded = !!expandedNotes[job._id];
            
            return (
              <div key={job._id} className={`job-card card-status-${job.status.toLowerCase()}`}>
                <div className="job-card-header">
                  <div>
                    <h4 className="job-company">{job.company}</h4>
                    <p className="job-role">{job.role}</p>
                  </div>
                  
                  {/* Status Dropdown/Selector */}
                  <select
                    value={job.status}
                    onChange={(e) => onStatusChange(job._id, e.target.value)}
                    className={`status-selector badge-${job.status.toLowerCase()}`}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="job-card-body">
                  <div className="job-meta-row">
                    <span className="job-meta-item">
                      <span className="meta-icon">📅</span> {formatDate(job.dateApplied)}
                    </span>
                    {job.salary && (
                      <span className="job-meta-item job-salary">
                        <span className="meta-icon">💰</span> {formatSalary(job.salary)}
                      </span>
                    )}
                  </div>

                  {job.notes && (
                    <div className="job-notes-box">
                      <p className={`job-notes-content ${isNotesExpanded ? 'expanded' : 'collapsed'}`}>
                        {job.notes}
                      </p>
                      {job.notes.length > 80 && (
                        <button 
                          className="notes-toggle-btn"
                          onClick={() => toggleNotes(job._id)}
                        >
                          {isNotesExpanded ? 'Show Less ▲' : 'Read More ▼'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="job-card-actions">
                  <button 
                    className="action-btn btn-edit"
                    onClick={() => onEdit(job)}
                    disabled={isConfirmingDelete}
                  >
                    ✏️ Edit
                  </button>

                  {isConfirmingDelete ? (
                    <div className="delete-confirm-group">
                      <span className="confirm-text">Confirm?</span>
                      <button 
                        className="action-btn btn-confirm-yes"
                        onClick={() => {
                          onDelete(job._id);
                          setConfirmDeleteId(null);
                        }}
                      >
                        Yes
                      </button>
                      <button 
                        className="action-btn btn-confirm-no"
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button 
                      className="action-btn btn-delete"
                      onClick={() => setConfirmDeleteId(job._id)}
                    >
                      🗑️ Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JobList;
