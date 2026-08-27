const CARD_META = [
  { key: 'todayCount', label: "Today's Visitors", tone: 'ink' },
  { key: 'insideCount', label: 'Currently Inside', tone: 'teal' },
  { key: 'completedCount', label: 'Completed Visits', tone: 'brass' },
];

export default function DashboardCards({ stats }) {
  return (
    <div className="badge-grid">
      {CARD_META.map((card) => (
        <div className={`badge-card badge-card--${card.tone}`} key={card.key}>
          <span className="badge-card__hole" aria-hidden="true" />
          <p className="badge-card__label">{card.label}</p>
          <p className="badge-card__value">{stats[card.key]}</p>
          <div className="badge-card__perforation" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
