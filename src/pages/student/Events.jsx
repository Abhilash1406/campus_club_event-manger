import { useContext } from "react";
import { EventContext } from "../../context/EventContext";

const Events = () => {
  const { registerEvent } = useContext(EventContext);

  const events = [
    {
      id: 1,
      title: "Tech Fest",
      date: "May 10",
      location: "Auditorium",
    },
    {
      id: 2,
      title: "Cultural Night",
      date: "May 16",
      location: "Open Theater",
    },
  ];

  return (
    <div>
      <h2>Available Events</h2>

      {events.map((event) => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <p>{event.location}</p>

          <button onClick={() => registerEvent(event)}>
            Register
          </button>
        </div>
      ))}
    </div>
  );
};

export default Events;