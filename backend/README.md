# Fest Event Management System - Backend

Backend API for the Fest Event Management System built with Node.js, Express, and MongoDB.

## Features

- User authentication (JWT-based)
- Event management (CRUD operations)
- User registration for events
- Role-based access control (Admin, Organizer, User)
- Event categories and filtering
- Team registrations

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fest-management
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

3. Run the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Organizer/Admin)
- `PUT /api/events/:id` - Update event (Organizer/Admin)
- `DELETE /api/events/:id` - Delete event (Organizer/Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Protected)
- `PUT /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Delete user (Admin)

### Registrations
- `GET /api/registrations` - Get user's registrations (Protected)
- `GET /api/registrations/event/:eventId` - Get event registrations (Organizer/Admin)
- `POST /api/registrations` - Register for event (Protected)
- `DELETE /api/registrations/:id` - Cancel registration (Protected)

## Models

### User
- name, email, password, role, phone, college

### Event
- title, description, category, date, time, venue, organizer, maxParticipants, registrationFee, status, tags, prizes, rules

### Registration
- event, user, teamName, teamMembers, status, paymentStatus
