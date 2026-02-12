import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: 'badge-info',
      ongoing: 'badge-success',
      completed: 'badge-warning',
      cancelled: 'badge-danger'
    };
    return badges[status] || 'badge-info';
  };

  return (
    <div className="event-card">
      {event.image && (
        <div className="event-image">
          <img src={event.image} alt={event.title} />
        </div>
      )}
      <div className="event-content">
        <div className="event-header">
          <h3>{event.title}</h3>
          <span className={`badge ${getStatusBadge(event.status)}`}>
            {event.status}
          </span>
        </div>
        
        <p className="event-category">{event.category}</p>
        <p className="event-description">
          {event.description.substring(0, 100)}...
        </p>
        
        <div className="event-details">
          <div className="event-info">
            <span>📅 {formatDate(event.date)}</span>
            <span>🕒 {event.time}</span>
          </div>
          <div className="event-info">
            <span>📍 {event.venue}</span>
            <span>👥 {event.registeredParticipants}/{event.maxParticipants}</span>
          </div>
        </div>
        
        {event.registrationFee > 0 && (
          <p className="event-fee">Fee: ₹{event.registrationFee}</p>
        )}
        
        <Link to={`/events/${event._id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
