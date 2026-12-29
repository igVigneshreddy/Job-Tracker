import { useCallback, useEffect, useState } from 'react';
import {
  createApplication,
  deleteApplication,
  getApplications,
  getStats,
  updateApplication,
} from './api/applicationsApi';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import FilterBar from './components/FilterBar';
import StatsBar from './components/StatsBar';

const emptyStats = { total: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };

function getErrorMessage(error) {
  return error.response?.data?.error || 'Could not reach the TrackHire API. Check the server and try again.';
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [filters, setFilters] = useState({ search: '', status: 'All' });
  const [editingApp, setEditingApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshData = useCallback(async (params = filters) => {
    setLoading(true);
    try {
      const [applicationData, statsData] = await Promise.all([
        getApplications(params),
        getStats(),
      ]);
      setApplications(applicationData);
      setStats(statsData);
      setError('');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  async function saveApplication(data) {
    try {
      if (editingApp) {
        await updateApplication(editingApp._id, data);
        setEditingApp(null);
      } else {
        await createApplication(data);
      }
      await refreshData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      throw requestError;
    }
  }

  async function changeStatus(application, status) {
    try {
      await updateApplication(application._id, { status });
      await refreshData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function removeApplication(id) {
    try {
      await deleteApplication(id);
      if (editingApp?._id === id) setEditingApp(null);
      await refreshData();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  function clearFilters() {
    setFilters({ search: '', status: 'All' });
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TrackHire home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>track<span>hire</span></span>
        </a>
        <span className="topbar-note"><span className="live-dot" /> YOUR CAREER, IN MOTION</span>
      </header>

      <div className="dashboard">
        <section className="hero">
          <div>
            <span className="eyebrow">JOB SEARCH, ORGANIZED</span>
            <h1>Make every opportunity <span>count.</span></h1>
            <p>A clear view of where you’ve applied, what’s next, and how far you’ve come.</p>
          </div>
          <div className="hero-decoration" aria-hidden="true">
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
            <span className="hero-spark">✳</span>
          </div>
        </section>

        <StatsBar stats={stats} />

        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError('')} aria-label="Dismiss error">×</button>
          </div>
        )}

        <ApplicationForm
          application={editingApp}
          onSave={saveApplication}
          onCancel={() => setEditingApp(null)}
        />

        <section className="applications-section">
          <div className="applications-toolbar">
            <div>
              <span className="eyebrow">STAY ON TOP OF WHAT’S NEXT</span>
              <h2>Your applications</h2>
            </div>
            <span className="updated-note">A little progress adds up.</span>
          </div>
          <FilterBar filters={filters} onChange={setFilters} onClear={clearFilters} />
          <ApplicationList
            applications={applications}
            loading={loading}
            onEdit={setEditingApp}
            onDelete={removeApplication}
            onStatusChange={changeStatus}
          />
        </section>
      </div>

      <footer className="footer">
        <span>TrackHire</span>
        <span>One step closer to what’s next.</span>
      </footer>
    </main>
  );
}
