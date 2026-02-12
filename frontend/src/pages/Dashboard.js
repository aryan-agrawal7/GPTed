import React, { useState, useEffect, useContext } from 'react';
import { usersAPI, eventsAPI } from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import './Pages.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    upcomingEvents: 0,
    completedEvents: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [usersResponse, eventsResponse] = await Promise.all([
        usersAPI.getAll(),
        eventsAPI.getAll({})
      ]);

      const allUsers = usersResponse.data.users;
      const allEvents = eventsResponse.data.events;

      setUsers(allUsers);
      setEvents(allEvents);
      
      setStats({
        totalUsers: allUsers.length,
        totalEvents: allEvents.length,
        upcomingEvents: allEvents.filter(e => e.status === 'upcoming').length,
        completedEvents: allEvents.filter(e => e.status === 'completed').length
      });
    } catch (err) {
      console.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return <div className="alert alert-error">Access denied. Admin only.</div>;
  }

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-page">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>

        <div className="stat-card">
          <h3>Total Events</h3>
          <p className="stat-number">{stats.totalEvents}</p>
        </div>

        <div className="stat-card">
          <h3>Upcoming Events</h3>
          <p className="stat-number">{stats.upcomingEvents}</p>
        </div>

        <div className="stat-card">
          <h3>Completed Events</h3>
          <p className="stat-number">{stats.completedEvents}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Users</h2>
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>College</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(0, 10).map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="badge badge-info">{user.role}</span></td>
                  <td>{user.college || 'N/A'}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Events</h2>
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Participants</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 10).map((event) => (
                <tr key={event._id}>
                  <td>{event.title}</td>
                  <td>{event.category}</td>
                  <td>{new Date(event.date).toLocaleDateString()}</td>
                  <td>{event.registeredParticipants}/{event.maxParticipants}</td>
                  <td>
                    <span className={`badge badge-${
                      event.status === 'upcoming' ? 'info' : 
                      event.status === 'ongoing' ? 'success' : 'warning'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
