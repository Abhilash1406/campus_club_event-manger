import { Link } from "react-router-dom";
import "../../styles/student.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">Campus Event</h2>

     <ul>
  <li><Link to="/student/dashboard">Dashboard</Link></li>
  <li><Link to="/student/events">Events</Link></li>
  <li><Link to="/student/my-events">My Events</Link></li>
  <li><Link to="/student/proposal">Proposal</Link></li>
  <li><Link to="/student/voting">Voting</Link></li>
  <li><Link to="/student/feedback">Feedback</Link></li>
  <li><Link to="/student/chat">Group Chat</Link></li>
  <li>Logout</li>
</ul>

      <div className="profile">
        <p>Abhilash</p>
        <span>Student</span>
      </div>
    </div>
  );
};

export default Sidebar;