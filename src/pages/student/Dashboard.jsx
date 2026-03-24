import Sidebar from "../../components/common/Sidebar";
import Navbar from "../../components/common/Navbar";
import EventCard from "../../components/student/EventCard";
import "../../styles/student.css";

const Dashboard = () => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <Navbar />

        {/* Stats */}
        <div className="stats">
          <div className="card">Upcoming Events: 5</div>
          <div className="card">Registered: 3</div>
          <div className="card">Total Events: 10</div>
        </div>

        {/* Events */}
        <h2 className="section-title">Available Events</h2>

        <div className="events-grid">
          <EventCard
            title="Tech Fest"
            date="May 10"
            location="Auditorium"
            image="https://via.placeholder.com/200"
          />
          <EventCard
            title="Cultural Night"
            date="May 16"
            location="Open Theater"
            image="https://via.placeholder.com/200"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;