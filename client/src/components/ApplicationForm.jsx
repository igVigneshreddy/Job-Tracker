import { useEffect, useState } from 'react';

const emptyApplication = {
  company: '',
  role: '',
  status: 'Applied',
  appliedDate: new Date().toISOString().slice(0, 10),
  jobUrl: '',
  notes: '',
};

function getFormValues(application) {
  if (!application) return { ...emptyApplication };

  return {
    company: application.company || '',
    role: application.role || '',
    status: application.status || 'Applied',
    appliedDate: application.appliedDate
      ? new Date(application.appliedDate).toISOString().slice(0, 10)
      : emptyApplication.appliedDate,
    jobUrl: application.jobUrl || '',
    notes: application.notes || '',
  };
}

export default function ApplicationForm({ application, onSave, onCancel }) {
  const [values, setValues] = useState(() => getFormValues(application));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValues(getFormValues(application));
    setError('');
  }, [application]);

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!values.company.trim()) {
      setError('Company name is required.');
      return;
    }

    if (!values.role.trim()) {
      setError('Role title is required.');
      return;
    }

    if (values.jobUrl.trim()) {
      try {
        const url = new URL(values.jobUrl);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported URL');
      } catch {
        setError('Enter a valid URL starting with http:// or https://.');
        return;
      }
    }

    setSaving(true);
    try {
      await onSave({
        ...values,
        company: values.company.trim(),
        role: values.role.trim(),
        jobUrl: values.jobUrl.trim(),
        notes: values.notes.trim(),
      });
      if (!application) setValues(getFormValues(null));
    } catch {
      setError('Could not save this application. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{application ? 'UPDATE YOUR TRACKER' : 'NEW OPPORTUNITY'}</span>
          <h2>{application ? 'Edit application' : 'Add an application'}</h2>
        </div>
        {application && <span className="editing-label">Editing</span>}
      </div>

      <form className="application-form" onSubmit={handleSubmit} noValidate>
        <label>
          <span>Company <span className="required-mark">*</span></span>
          <input name="company" maxLength="100" value={values.company} onChange={updateField} placeholder="e.g. Acme Inc." required />
        </label>
        <label>
          <span>Role <span className="required-mark">*</span></span>
          <input name="role" maxLength="100" value={values.role} onChange={updateField} placeholder="e.g. Product Designer" required />
        </label>
        <label>
          Status
          <select name="status" value={values.status} onChange={updateField}>
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </label>
        <label>
          Applied date
          <input name="appliedDate" type="date" value={values.appliedDate} onChange={updateField} />
        </label>
        <label className="form-wide">
          Job posting URL
          <input name="jobUrl" type="url" value={values.jobUrl} onChange={updateField} placeholder="https://company.com/careers/role" />
        </label>
        <label className="form-wide">
          Notes
          <textarea name="notes" maxLength="500" rows="2" value={values.notes} onChange={updateField} placeholder="Add a reminder or a few details..." />
        </label>

        {error && <p className="form-error form-wide" role="alert">{error}</p>}

        <div className="form-actions form-wide">
          {application && (
            <button className="button button-quiet" type="button" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
          )}
          <button className="button button-primary" type="submit" disabled={saving}>
            {saving ? 'Saving…' : application ? 'Save changes' : 'Add application'}
          </button>
        </div>
      </form>
    </section>
  );
}
