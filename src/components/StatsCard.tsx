interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  accent?: string;
}

export function StatsCard({ title, value, subtitle, accent }: Props) {
  return (
    <div className="card">
      <p className="small" style={{ color: '#475569', margin: 0 }}>{title}</p>
      <h2 style={{ margin: '0.25rem 0' }}>{value}</h2>
      {subtitle && <p className="small" style={{ color: '#0f172a' }}>{subtitle}</p>}
      {accent && <span className="badge">{accent}</span>}
    </div>
  );
}
