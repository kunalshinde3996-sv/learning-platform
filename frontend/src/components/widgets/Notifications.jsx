import "../../styles/widgets.css";
import { FaBell, FaCheckCircle, FaQuestionCircle, FaAward, FaBook } from "react-icons/fa";

function Notifications(){

return(

<div className="widget">

<h3><FaBell /> Notifications</h3>

<ul>

<li><FaCheckCircle /> React assignment submitted</li>

<li><FaQuestionCircle /> New quiz available</li>

<li><FaAward /> Certificate unlocked</li>

<li><FaBook /> New course added</li>

</ul>

</div>

)

}

export default Notifications;
