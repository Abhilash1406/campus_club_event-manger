import { createContext, useState } from "react";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [registeredEvents, setRegisteredEvents] = useState([]);

  const registerEvent = (event) => {
    // prevent duplicate registration
    const alreadyRegistered = registeredEvents.find(
      (e) => e.id === event.id
    );

    if (!alreadyRegistered) {
      setRegisteredEvents([...registeredEvents, event]);
    }
  };

  return (
    <EventContext.Provider value={{ registeredEvents, registerEvent }}>
      {children}
    </EventContext.Provider>
  );
};