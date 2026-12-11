
function StatCard({ title, value, change, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{change}</span>
      </div>

      <div className="stat-icon">
        <Icon size={26} />
      </div>
    </div>
  );
}

export default StatCard;
