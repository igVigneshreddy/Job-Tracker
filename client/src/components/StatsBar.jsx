const statCards = [
  { key: 'total', label: 'Total' },
  { key: 'Applied', label: 'Applied' },
  { key: 'Interview', label: 'Interview' },
  { key: 'Offer', label: 'Offer' },
  { key: 'Rejected', label: 'Rejected' },
];

export default function StatsBar({ stats }) {
  return (
    <section className="stats-grid" aria-label="Application statistics">
      {statCards.map(({ key, label }) => (
        <article className={`stat-card stat-${key.toLowerCase()}`} key={key}>
          <span className="stat-label">{label}</span>
          <strong className="stat-value">{stats[key] ?? 0}</strong>
        </article>
      ))}
    </section>
  );
}
