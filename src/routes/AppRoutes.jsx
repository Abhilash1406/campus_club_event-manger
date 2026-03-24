import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/student/Dashboard";
import Events from "../pages/student/Events";
import MyEvents from "../pages/student/MyEvents";
import Proposal from "../pages/student/Proposal";
import Voting from "../pages/student/Voting";
import Feedback from "../pages/student/Feedback";
import Chat from "../pages/student/Chat";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />  {/* default route */}
        <Route path="/student/dashboard" element={<Dashboard />} />
        <Route path="/student/events" element={<Events />} />
        <Route path="/student/my-events" element={<MyEvents />} />
        <Route path="/student/proposal" element={<Proposal />} />
        <Route path="/student/voting" element={<Voting />} />
        <Route path="/student/feedback" element={<Feedback />} />
        <Route path="/student/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;