const API_BASE = 'http://localhost:5002/api';

/**
 * Custom error class for API requests
 */
class APIError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'APIError';
    this.status = status;
  }
}

/**
 * Handle API responses and throw on errors
 */
const handleResponse = async (response) => {
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const errorMsg = data?.message || response.statusText || 'An unknown error occurred';
    throw new APIError(errorMsg, response.status);
  }

  return data;
};

/**
 * API Service for interacting with the backend
 */
export const api = {
  // Check Database connection health status
  async checkStatus() {
    try {
      const response = await fetch(`${API_BASE}/status`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to contact status endpoint:', error);
      return {
        success: false,
        dbConnected: false,
        dbStatus: 'Offline',
        dbDetails: 'Backend server is unreachable. Please verify that the server is running on port 5002.'
      };
    }
  },

  // Get all job applications
  async getJobs() {
    const response = await fetch(`${API_BASE}/jobs`);
    return await handleResponse(response);
  },

  // Create a new job application
  async createJob(jobData) {
    const response = await fetch(`${API_BASE}/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });
    return await handleResponse(response);
  },

  // Update a job application
  async updateJob(id, jobData) {
    const response = await fetch(`${API_BASE}/jobs/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });
    return await handleResponse(response);
  },

  // Delete a job application
  async deleteJob(id) {
    const response = await fetch(`${API_BASE}/jobs/${id}`, {
      method: 'DELETE',
    });
    return await handleResponse(response);
  }
};
