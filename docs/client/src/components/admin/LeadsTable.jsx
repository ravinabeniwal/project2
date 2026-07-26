import StatusDropdown from './StatusDropdown.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import Spinner from '../ui/Spinner.jsx';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function LeadsTable({ leads, loading, error, onStatusChange, searchActive }) {
  if (loading) {
    return (
      <div className="table-state">
        <Spinner />
        <p>Loading leads…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="table-state table-state--error">
        <p>{error}</p>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <EmptyState
        title={searchActive ? 'No leads match your search' : 'No leads yet'}
        body={
          searchActive
            ? 'Try a different name or email.'
            : 'New submissions from the landing page will show up here.'
        }
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="leads-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Budget</th>
            <th>Message</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td className="leads-table__name">{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.budget}</td>
              <td className="leads-table__message" title={lead.message}>{lead.message}</td>
              <td><StatusDropdown leadId={lead._id} status={lead.status} onChange={onStatusChange} /></td>
              <td>{formatDate(lead.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
