import React, { useState, useEffect } from 'react';

const JobForm = ({ onSubmit, initialJob = null, onCancel = null }) => {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [dateApplied, setDateApplied] = useState('');
  const [salary, setSalary] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Pre-fill form when in edit mode
  useEffect(() => {
    if (initialJob) {
      setCompany(initialJob.company || '');
      setRole(initialJob.role || '');
      setStatus(initialJob.status || 'Applied');
      
      // Format date to YYYY-MM-DD for date input
      if (initialJob.dateApplied) {
        const d = new Date(initialJob.dateApplied);
        const formattedDate = d.toISOString().split('T')[0];
        setDateApplied(formattedDate);
      } else {
        setDateApplied('');
      }
      
      setSalary(initialJob.salary !== null && initialJob.salary !== undefined ? initialJob.salary : '');
      setNotes(initialJob.notes || '');
    } else {
      // Set defaults for new job
      setCompany('');
      setRole('');
      setStatus('Applied');
      setDateApplied(new Date().toISOString().split('T')[0]); // Default to today
      setSalary('');
      setNotes('');
    }
    setError('');
  }, [initialJob]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!company.trim()) {
      setError('Company name is required.');
      return;
    }
    if (!role.trim()) {
      setError('Role / Position title is required.');
      return;
    }

    const jobData = {
      company: company.trim(),
      role: role.trim(),
      status,
      dateApplied: dateApplied ? new Date(dateApplied) : new Date(),
      salary: salary === '' ? null : Number(salary),
      notes: notes.trim()
    };

    onSubmit(jobData);

    // Reset if it was a create form
    if (!initialJob) {
      setCompany('');
      setRole('');
      setStatus('Applied');
      setDateApplied(new Date().toISOString().split('T')[0]);
      setSalary('');
      setNotes('');
    }
    setError('');
  };

  return (
    <div className={`form-card ${initialJob ? 'edit-mode' : 'create-mode'}`}>
      <h3>{initialJob ? '✏️ Edit Job Application' : '➕ Track New Application'}</h3>
      
      {error && <div className="form-error-alert">{error}</div>}
      
      <form onSubmit={handleSubmit} className="job-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="company">Company Name <span className="required-star">*</span></label>
            <input
              type="text"
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Google, Stripe, Canva"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="role">Role / Position <span className="required-star">*</span></label>
            <input
              type="text"
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Software Engineer, Product Manager"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Application Status</label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={`select-status select-${status.toLowerCase()}`}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="dateApplied">Date Applied</label>
            <input
              type="date"
              id="dateApplied"
              value={dateApplied}
              onChange={(e) => setDateApplied(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="salary">Annual Salary (USD)</label>
            <input
              type="number"
              id="salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="e.g. 120000"
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes / Details</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Interview process, contact person, referral details, tech stack..."
            rows="3"
          />
        </div>

        <div className="form-actions">
          {onCancel && (
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {initialJob ? 'Save Changes' : 'Add Application'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobForm;
