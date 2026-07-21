import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

import "../../styles/charts.css";

const data = [
  { day: "Mon", progress: 20 },
  { day: "Tue", progress: 45 },
  { day: "Wed", progress: 60 },
  { day: "Thu", progress: 72 },
  { day: "Fri", progress: 80 },
  { day: "Sat", progress: 90 },
  { day: "Sun", progress: 96 },
];

function ProgressChart() {
  return (
    <div className="chart-card">

      <h3>Learning Progress</h3>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>

          <defs>

            <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">

              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.9}/>

              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>

            </linearGradient>

          </defs>

          <XAxis
            dataKey="day"
            stroke="#94A3B8"
          />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="progress"
            stroke="#3B82F6"
            fill="url(#colorProgress)"
            strokeWidth={4}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ProgressChart;