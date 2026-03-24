import { useContext } from "react";
import { EventContext } from "../../context/EventContext";

const MyEvents = () => {
  const { registeredEvents } = useContext(EventContext);

  return (
    <div>
      <h2>My Registered Events</h2>

      {registeredEvents.length === 0 ? (
        <p>No events registered</p>
      ) : (
        registeredEvents.map((event) => (
          <div key={event.id}>
            <h3>{event.title}</h3>
            <p>{event.date}</p>
            <p>{event.location}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default MyEvents;