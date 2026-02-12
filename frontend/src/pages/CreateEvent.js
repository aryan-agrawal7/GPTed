import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsAPI } from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import './Pages.css';

const CreateEvent = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technical',
    date: '',
    time: '',
    venue: '',
    maxParticipants: 100,
    registrationFee: 0,
    status: 'upcoming',
    tags: '',
    'prizes.first': '',
    'prizes.second': '',
    'prizes.third': '',
    rules: '',
    'contactPerson.name': '',
    'contactPerson.email': '',
    'contactPerson.phone': ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user || (user.role !== 'admin' && user.role !== 'organizer')) {
    return <div className="alert alert-error">Access denied. Only admins and organizers can create events.</div>;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const eventData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        rules: formData.rules.split('\n').filter(rule => rule.trim()),
        prizes: {
          first: formData['prizes.first'],
          second: formData['prizes.second'],
          third: formData['prizes.third']
        },
        contactPerson: {
          name: formData['contactPerson.name'],
          email: formData['contactPerson.email'],
          phone: formData['contactPerson.phone']
        }
      };

      delete eventData['prizes.first'];
      delete eventData['prizes.second'];
      delete eventData['prizes.third'];
      delete eventData['contactPerson.name'];
      delete eventData['contactPerson.email'];
      delete eventData['contactPerson.phone'];

      await eventsAPI.create(eventData);
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-page">
      <h1>Create New Event</h1>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Event Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
            <option value="Workshop">Workshop</option>
            <option value="Competition">Competition</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Time *</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Venue *</label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Max Participants *</label>
            <input
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Registration Fee (₹)</label>
            <input
              type="number"
              name="registrationFee"
              value={formData.registrationFee}
              onChange={handleChange}
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Tags (comma-separated)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="e.g., coding, hackathon, competition"
          />
        </div>

        <div className="form-group">
          <label>Rules (one per line)</label>
          <textarea
            name="rules"
            value={formData.rules}
            onChange={handleChange}
            rows="4"
            placeholder="Enter each rule on a new line"
          />
        </div>

        <h3>Prizes</h3>
        <div className="form-group">
          <label>First Prize</label>
          <input
            type="text"
            name="prizes.first"
            value={formData['prizes.first']}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Second Prize</label>
          <input
            type="text"
            name="prizes.second"
            value={formData['prizes.second']}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Third Prize</label>
          <input
            type="text"
            name="prizes.third"
            value={formData['prizes.third']}
            onChange={handleChange}
          />
        </div>

        <h3>Contact Person</h3>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="contactPerson.name"
            value={formData['contactPerson.name']}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="contactPerson.email"
            value={formData['contactPerson.email']}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            name="contactPerson.phone"
            value={formData['contactPerson.phone']}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;
