import "../../styles/widgets.css";
import { FaCalendarAlt, FaCircle } from "react-icons/fa";

function UpcomingTasks(){

return(

<div className="widget">

<h3><FaCalendarAlt /> Upcoming Tasks</h3>

<ul>

<li><FaCircle size={6} /> HTML Quiz</li>

<li><FaCircle size={6} /> React Project</li>

<li><FaCircle size={6} /> Database Assignment</li>

<li><FaCircle size={6} /> Final Presentation</li>

</ul>

</div>

)

}

export default UpcomingTasks;
