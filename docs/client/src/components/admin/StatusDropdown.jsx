const STATUSES = ['New', 'Contacted', 'Closed'];

export default function StatusDropdown({ leadId, status, onChange }) {
  return (
    <select
      className={`status-dropdown status-dropdown--${status.toLowerCase()}`}
      value={status}
      onChange={(e) => onChange(leadId, e.target.value)}
      aria-label="Change lead status"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}
