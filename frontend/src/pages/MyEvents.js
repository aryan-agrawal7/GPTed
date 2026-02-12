import React, { useState, useEffect, useContext } from 'react';
import { registrationsAPI } from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Pages.css';

const MyEvents = () => {
  const { user } = useContext(AuthContext);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchMyRegistrations();
    }
  }, [user]);

  const fetchMyRegistrations = async () => {
    try {
      const response = await registrationsAPI.getMyRegistrations();
      setRegistrations(response.data.registrations);
    } catch (err) {
      setError('Failed to fetch registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRegistration = async (id) => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      try {
        await registrationsAPI.cancel(id);
        fetchMyRegistrations();
      } catch (err) {
        alert('Failed to cancel registration');
      }
    }
  };

  if (!user) {
    return <div className="alert alert-error">Please login to view your events</div>;
  }

  if (loading) return <div className="loading">Loading...</div>;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="my-events-page">
      <h1>My Registered Events</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {registrations.length === 0 ? (
        <div className="card">
          <p>You haven't registered for any events yet.</p>
          <Link to="/events" className="btn btn-primary">Browse Events</Link>
        </div>
      ) : (
        <div className="registrations-list">
          {registrations.map((registration) => (
            <div key={registration._id} className="card registration-item">
              <div className="registration-header">
                <h3>{registration.event.title}</h3>
                <span className={`badge badge-${registration.status === 'confirmed' ? 'success' : 'warning'}`}>
                  {registration.status}
                </span>
              </div>

              <div className="registration-details">
                <p><strong>Category:</strong> {registration.event.category}</p>
                <p><strong>Date:</strong> {formatDate(registration.event.date)}</p>
                <p><strong>Time:</strong> {registration.event.time}</p>
                <p><strong>Venue:</strong> {registration.event.venue}</p>
                <p><strong>Registered on:</strong> {formatDate(registration.registeredAt)}</p>
                
                {registration.teamName && (
                  <p><strong>Team Name:</strong> {registration.teamName}</p>
                )}
              </div>

              <div className="registration-actions">
                <Link to={`/events/${registration.event._id}`} className="btn btn-primary">
                  View Event
                </Link>
                <button
                  onClick={() => handleCancelRegistration(registration._id)}
                  className="btn btn-danger"
                >
                  Cancel Registration
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
