import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from "recharts";

import "../../styles/charts.css";

const data = [

{week:"W1",hours:12},

{week:"W2",hours:20},

{week:"W3",hours:18},

{week:"W4",hours:30},

];

function ActivityChart(){

return(

<div className="chart-card">

<h3>Weekly Activity</h3>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={data}>

<XAxis dataKey="week" stroke="#94A3B8"/>

<Tooltip/>

<Bar
dataKey="hours"
fill="#8B5CF6"
radius={[8,8,0,0]}
/>

</BarChart>

</ResponsiveContainer>

</div>

)

}

export default ActivityChart;