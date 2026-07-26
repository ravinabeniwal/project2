export default function EmptyState({ title, body }) {
  return (
    <div className="empty-state">
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
        <rect x="10" y="18" width="52" height="38" rx="6" stroke="currentColor" strokeWidth="2" />
        <path d="M10 26h52" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="22" r="1.5" fill="currentColor" />
        <circle cx="26" cy="22" r="1.5" fill="currentColor" />
        <path d="M22 38h20M22 46h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}
