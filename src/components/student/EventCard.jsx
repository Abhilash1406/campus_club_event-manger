const EventCard = ({ title, date, location, image }) => {
  return (
    <div className="event-card">
     <img src={image} alt="event" />
      <img src="https://via.placeholder.com/300x150" alt="event" />
      <h4>{title}</h4>
      <p>{date}</p>
      <p>{location}</p>
      <button>Register</button>
    </div>
  );
};

export default EventCard;