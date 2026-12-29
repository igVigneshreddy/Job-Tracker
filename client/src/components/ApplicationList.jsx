const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(value));
}

function safeJobUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

export default function ApplicationList({
  applications,
  loading,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  async function confirmDelete(application) {
    if (window.confirm(`Delete the application at ${application.company}?`)) {
      await onDelete(application._id);
    }
  }

  return (
    <section className="panel list-panel">
      <div className="section-heading list-heading">
        <div>
          <span className="eyebrow">YOUR PIPELINE</span>
          <h2>Applications <span className="result-count">{applications.length}</span></h2>
        </div>
      </div>

      {loading && applications.length === 0 ? (
        <div className="empty-state" role="status">
          <span className="loading-spinner" />
          <p>Loading your applications…</p>
        </div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">↗</span>
          <h3>No applications found</h3>
          <p>Add your first opportunity or try changing your filters.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Applied date</th>
                <th scope="col">Notes</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => {
                const jobUrl = safeJobUrl(application.jobUrl);
                return (
                  <tr key={application._id}>
                    <td data-label="Company">
                      <strong className="company-name">{application.company}</strong>
                      {jobUrl && (
                        <a className="job-link" href={jobUrl} target="_blank" rel="noreferrer">
                          View job <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </td>
                    <td data-label="Role">{application.role}</td>
                    <td data-label="Status">
                      <div className="status-cell">
                        <span className={`status-pill status-${application.status.toLowerCase()}`}>{application.status}</span>
                        <label className="sr-only" htmlFor={`status-${application._id}`}>Change status for {application.company}</label>
                        <select
                          id={`status-${application._id}`}
                          className="quick-status"
                          aria-label={`Update status for ${application.company}`}
                          value={application.status}
                          onChange={(event) => onStatusChange(application, event.target.value)}
                        >
                          {statuses.map((status) => <option key={status}>{status}</option>)}
                        </select>
                      </div>
                    </td>
                    <td data-label="Applied date" className="date-cell">{formatDate(application.appliedDate)}</td>
                    <td data-label="Notes" className="notes-cell" title={application.notes}>{application.notes || '—'}</td>
                    <td data-label="Actions">
                      <div className="row-actions">
                        <button className="icon-button" type="button" onClick={() => onEdit(application)} aria-label={`Edit ${application.company} application`}>Edit</button>
                        <button className="icon-button delete-action" type="button" onClick={() => confirmDelete(application)} aria-label={`Delete ${application.company} application`}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
