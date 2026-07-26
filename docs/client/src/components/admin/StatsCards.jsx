const CARDS = [
  { key: 'total', label: 'Total leads' },
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'closed', label: 'Closed' },
];

export default function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      {CARDS.map((c) => (
        <div className={`stat-card stat-card--${c.key}`} key={c.key}>
          <span className="stat-card__label">{c.label}</span>
          <span className="stat-card__value">{stats[c.key] ?? 0}</span>
        </div>
      ))}
    </div>
  );
}
