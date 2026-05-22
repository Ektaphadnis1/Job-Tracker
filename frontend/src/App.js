import React, { useState, useEffect } from 'react';
import { api } from './api';
import Dashboard from './components/Dashboard';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import './App.css';

// Rich Mock Data for Demo/Offline Mode
const INITIAL_DEMO_JOBS = [
  {
    _id: "demo-1",
    company: "Stripe",
    role: "Senior Full Stack Engineer",
    status: "Interview",
    dateApplied: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    salary: 165000,
    notes: "Initial phone screening completed. Tech screen scheduled for next Tuesday. Review API integration patterns and system design."
  },
  {
    _id: "demo-2",
    company: "Google",
    role: "Software Engineer II",
    status: "Applied",
    dateApplied: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    salary: 180000,
    notes: "Applied via internal referral. Resume status shows 'Under Review' on portal. Reached out to recruiter on LinkedIn."
  },
  {
    _id: "demo-3",
    company: "Canva",
    role: "Frontend Developer",
    status: "Offer",
    dateApplied: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
    salary: 135000,
    notes: "Received offer! Compensation package: $135k base + equity + unlimited PTO. Decision due by Friday."
  },
  {
    _id: "demo-4",
    company: "Netflix",
    role: "UI Engineer",
    status: "Rejected",
    dateApplied: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), // 20 days ago
    salary: 220000,
    notes: "Made it to the final virtual onsite round. Feedback: Strong coding skills, but they went with a candidate with more WebGL experience."
  }
];

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [dbStatus, setDbStatus] = useState({
    dbConnected: false,
    dbStatus: 'Offline',
    dbDetails: 'Checking database status...'
  });

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Check DB status and fetch data
  const checkStatusAndLoadData = async () => {
    setLoading(true);
    try {
      const statusRes = await api.checkStatus();
      setDbStatus(statusRes);
      
      if (statusRes.dbConnected) {
        // Fetch jobs from MongoDB
        const jobsRes = await api.getJobs();
        if (jobsRes.success) {
          setJobs(jobsRes.data);
        }
      } else {
        // Fallback to Demo In-Memory mode
        // If state is already filled (meaning they did in-memory CRUD), do not reset it
        setJobs(prevJobs => prevJobs.length > 0 ? prevJobs : INITIAL_DEMO_JOBS);
        console.log('Database is offline. Loading mock data.');
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
      showToast('Error communicating with backend API', 'error');
      setJobs(prevJobs => prevJobs.length > 0 ? prevJobs : INITIAL_DEMO_JOBS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkStatusAndLoadData();
  }, []);

  // Create Job
  const handleAddJob = async (jobData) => {
    if (dbStatus.dbConnected) {
      try {
        setLoading(true);
        const res = await api.createJob(jobData);
        if (res.success) {
          setJobs(prev => [res.data, ...prev]);
          showToast(`Successfully tracked application at ${jobData.company}!`);
        }
      } catch (err) {
        showToast(err.message || 'Failed to save application', 'error');
      } finally {
        setLoading(false);
      }
    } else {
      // In-Memory Fallback
      const mockNewJob = {
        ...jobData,
        _id: `mock-${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setJobs(prev => [mockNewJob, ...prev]);
      showToast(`Demo Mode: Added ${jobData.company} in-memory!`, 'info');
    }
  };

  // Update Job
  const handleUpdateJob = async (jobData) => {
    if (!editingJob) return;

    if (dbStatus.dbConnected) {
      try {
        setLoading(true);
        const res = await api.updateJob(editingJob._id, jobData);
        if (res.success) {
          setJobs(prev => prev.map(job => job._id === editingJob._id ? res.data : job));
          showToast(`Updated application details for ${jobData.company}.`);
          closeEditModal();
        }
      } catch (err) {
        showToast(err.message || 'Failed to update application', 'error');
      } finally {
        setLoading(false);
      }
    } else {
      // In-Memory Fallback
      setJobs(prev => prev.map(job => 
        job._id === editingJob._id 
          ? { ...job, ...jobData, updatedAt: new Date() } 
          : job
      ));
      showToast(`Demo Mode: Updated ${jobData.company} details!`, 'info');
      closeEditModal();
    }
  };

  // Quick Status Toggle on Card
  const handleStatusChange = async (id, newStatus) => {
    const jobToUpdate = jobs.find(j => j._id === id);
    if (!jobToUpdate) return;

    if (dbStatus.dbConnected) {
      try {
        const res = await api.updateJob(id, { status: newStatus });
        if (res.success) {
          setJobs(prev => prev.map(job => job._id === id ? res.data : job));
          showToast(`Status updated to ${newStatus} for ${jobToUpdate.company}`);
        }
      } catch (err) {
        showToast(err.message || 'Failed to update status', 'error');
      }
    } else {
      // In-Memory Fallback
      setJobs(prev => prev.map(job => 
        job._id === id 
          ? { ...job, status: newStatus, updatedAt: new Date() } 
          : job
      ));
      showToast(`Demo Mode: Set ${jobToUpdate.company} status to ${newStatus}!`, 'info');
    }
  };

  // Delete Job
  const handleDeleteJob = async (id) => {
    const jobToDelete = jobs.find(j => j._id === id);
    const companyName = jobToDelete ? jobToDelete.company : 'application';

    if (dbStatus.dbConnected) {
      try {
        setLoading(true);
        const res = await api.deleteJob(id);
        if (res.success) {
          setJobs(prev => prev.filter(job => job._id !== id));
          showToast(`Successfully deleted ${companyName} application.`);
        }
      } catch (err) {
        showToast(err.message || 'Failed to delete application', 'error');
      } finally {
        setLoading(false);
      }
    } else {
      // In-Memory Fallback
      setJobs(prev => prev.filter(job => job._id !== id));
      showToast(`Demo Mode: Deleted ${companyName} application.`, 'warning');
    }
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setIsModalOpen(true);
  };

  const closeEditModal = () => {
    setEditingJob(null);
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <span className="toast-icon">
            {toast.type === 'success' && '✅'}
            {toast.type === 'error' && '❌'}
            {toast.type === 'info' && '💡'}
            {toast.type === 'warning' && '🗑️'}
          </span>
          <span className="toast-message">{toast.message}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="app-header">
        <div className="header-brand">
          <div className="logo-icon">💼</div>
          <h1>TalentTrack</h1>
          <span className="badge-logo-sub">MERN</span>
        </div>

        {/* Database Health Badge / System status */}
        <div className={`db-status-badge status-${dbStatus.dbConnected ? 'online' : 'offline'}`}>
          <span className="status-dot"></span>
          <span className="status-label">
            DB: {dbStatus.dbStatus}
          </span>
          <div className="db-tooltip">
            <p><strong>Database details:</strong></p>
            <p>{dbStatus.dbDetails}</p>
            {!dbStatus.dbConnected && (
              <p className="highlight-text">Running in Demo Mode. Data resets on refresh.</p>
            )}
          </div>
        </div>
      </header>

      {/* Database Warning Banner */}
      {!dbStatus.dbConnected && (
        <div className="db-offline-banner">
          <div className="banner-icon">⚠️</div>
          <div className="banner-content">
            <h4>Running in Demo Mode (In-Memory Data Only)</h4>
            <p>
              To enable permanent MongoDB persistence, update the <code>MONGO_URI</code> key inside <code>backend/.env</code> with a valid MongoDB Atlas connection string.
            </p>
          </div>
          <button className="btn btn-sm btn-outline-warning" onClick={checkStatusAndLoadData}>
            🔄 Retry Connection
          </button>
        </div>
      )}

      <main className="app-main">
        {/* Top Section: Dashboard Summary & Create Form side-by-side */}
        <section className="top-section">
          <div className="dashboard-section-wrapper">
            <h2>📊 Status Summary Dashboard</h2>
            <Dashboard jobs={jobs} />
          </div>

          <div className="form-section-wrapper">
            <h2>➕ Add Job Application</h2>
            <JobForm onSubmit={handleAddJob} />
          </div>
        </section>

        {/* Bottom Section: Search Filters and Pipeline Cards */}
        <section className="pipeline-section">
          <div className="section-header-row">
            <h2>📁 Application Pipeline ({jobs.length})</h2>
            {loading && <div className="spinner-loader"></div>}
          </div>
          
          <JobList 
            jobs={jobs} 
            onEdit={openEditModal} 
            onDelete={handleDeleteJob}
            onStatusChange={handleStatusChange}
          />
        </section>
      </main>

      {/* Edit Job Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={closeEditModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeEditModal}>×</button>
            <JobForm 
              initialJob={editingJob} 
              onSubmit={handleUpdateJob} 
              onCancel={closeEditModal} 
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="app-footer-brand">
        <p>TalentTrack Application Tracker • Built using MERN (MongoDB, Express, React, Node.js)</p>
        <p className="footer-copyright">© {new Date().getFullYear()} TalentTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
