import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Fest Event Management System</h1>
        <p>Discover and register for amazing college fest events</p>
        <div className="hero-buttons">
          <Link to="/events" className="btn btn-primary">
            Browse Events
          </Link>
          <Link to="/register" className="btn btn-success">
            Get Started
          </Link>
        </div>
      </div>

      <div className="features">
        <h2>Features</h2>
        <div className="grid">
          <div className="card">
            <h3>🎯 Easy Registration</h3>
            <p>Register for events with just a few clicks</p>
          </div>
          <div className="card">
            <h3>📅 Event Management</h3>
            <p>Organizers can create and manage events efficiently</p>
          </div>
          <div className="card">
            <h3>👥 Team Participation</h3>
            <p>Register as a team for group events</p>
          </div>
          <div className="card">
            <h3>🏆 Track Events</h3>
            <p>Keep track of all your registered events</p>
          </div>
        </div>
      </div>

      <div className="categories">
        <h2>Event Categories</h2>
        <div className="category-list">
          <div className="category-item">Technical</div>
          <div className="category-item">Cultural</div>
          <div className="category-item">Sports</div>
          <div className="category-item">Workshop</div>
          <div className="category-item">Competition</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
