import "../../styles/widgets.css";

function RecentActivity() {
  const activities = [
    {
      title: "Completed React Quiz",
      time: "10 mins ago",
      color: "#10B981",
    },
    {
      title: "Uploaded Assignment",
      time: "1 hour ago",
      color: "#3B82F6",
    },
    {
      title: "Earned Certificate",
      time: "Yesterday",
      color: "#F59E0B",
    },
    {
      title: "Enrolled in Node.js",
      time: "2 days ago",
      color: "#8B5CF6",
    },
  ];

  return (
    <div className="widget-card">
      <h3>Recent Activity</h3>

      {activities.map((item, index) => (
        <div className="activity-item" key={index}>
          <div
            className="activity-dot"
            style={{ background: item.color }}
          ></div>

          <div>
            <h4>{item.title}</h4>
            <small>{item.time}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecentActivity;