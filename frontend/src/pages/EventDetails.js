import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsAPI, registrationsAPI } from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventsAPI.getById(id);
      setEvent(response.data.event);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch event');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setRegistering(true);
    setError('');
    setSuccess('');

    try {
      await registrationsAPI.register({ event: id });
      setSuccess('Successfully registered for the event!');
      fetchEvent(); // Refresh event data
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventsAPI.delete(id);
        navigate('/events');
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete event');
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!event) return <div>Event not found</div>;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const canEdit = user && (user.id === event.organizer?._id || user.role === 'admin');

  return (
    <div className="event-details">
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="event-header">
        <h1>{event.title}</h1>
        <span className={`badge badge-${event.status}`}>{event.status}</span>
      </div>

      <div className="event-info-grid">
        <div className="info-item">
          <strong>Category:</strong> {event.category}
        </div>
        <div className="info-item">
          <strong>Date:</strong> {formatDate(event.date)}
        </div>
        <div className="info-item">
          <strong>Time:</strong> {event.time}
        </div>
        <div className="info-item">
          <strong>Venue:</strong> {event.venue}
        </div>
        <div className="info-item">
          <strong>Participants:</strong> {event.registeredParticipants}/{event.maxParticipants}
        </div>
        {event.registrationFee > 0 && (
          <div className="info-item">
            <strong>Fee:</strong> ₹{event.registrationFee}
          </div>
        )}
      </div>

      <div className="event-section">
        <h2>Description</h2>
        <p>{event.description}</p>
      </div>

      {event.tags && event.tags.length > 0 && (
        <div className="event-section">
          <h2>Tags</h2>
          <div className="tags">
            {event.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      )}

      {event.rules && event.rules.length > 0 && (
        <div className="event-section">
          <h2>Rules</h2>
          <ul>
            {event.rules.map((rule, index) => (
              <li key={index}>{rule}</li>
            ))}
          </ul>
        </div>
      )}

      {(event.prizes?.first || event.prizes?.second || event.prizes?.third) && (
        <div className="event-section">
          <h2>Prizes</h2>
          <div className="prizes">
            {event.prizes.first && <p>🥇 First: {event.prizes.first}</p>}
            {event.prizes.second && <p>🥈 Second: {event.prizes.second}</p>}
            {event.prizes.third && <p>🥉 Third: {event.prizes.third}</p>}
          </div>
        </div>
      )}

      {event.contactPerson && (
        <div className="event-section">
          <h2>Contact</h2>
          <p><strong>Name:</strong> {event.contactPerson.name}</p>
          <p><strong>Email:</strong> {event.contactPerson.email}</p>
          {event.contactPerson.phone && (
            <p><strong>Phone:</strong> {event.contactPerson.phone}</p>
          )}
        </div>
      )}

      <div className="event-actions">
        {user && !canEdit && event.status === 'upcoming' && (
          <button
            className="btn btn-success"
            onClick={handleRegister}
            disabled={registering || event.registeredParticipants >= event.maxParticipants}
          >
            {registering ? 'Registering...' : 'Register for Event'}
          </button>
        )}

        {canEdit && (
          <>
            <button className="btn btn-primary" onClick={() => navigate(`/edit-event/${id}`)}>
              Edit Event
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete Event
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default EventDetails;
