# Fest Event Management System

A comprehensive MERN stack application for managing college fest events.

## Project Structure

```
llal/
├── backend/           # Node.js + Express backend
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── middleware/   # Authentication middleware
│   └── server.js     # Server entry point
│
└── frontend/         # React frontend
    ├── public/       # Static files
    └── src/
        ├── components/  # Reusable components
        ├── pages/       # Page components
        ├── context/     # React context
        └── utils/       # Utility functions
```

## Features

### User Features
- User registration and authentication
- Browse events with filtering and search
- View detailed event information
- Register for events (individual or team)
- View registered events
- Cancel registrations

### Organizer Features
- Create and manage events
- Set event details (date, time, venue, fees, etc.)
- Add prizes, rules, and contact information
- View event registrations

### Admin Features
- Full access to all features
- Admin dashboard with statistics
- User management
- Event management

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Context API** - State management

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fest-management
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

4. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on http://localhost:3000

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

### Registrations
- `GET /api/registrations` - Get user's registrations (Protected)
- `GET /api/registrations/event/:eventId` - Get event registrations (Organizer/Admin)
- `POST /api/registrations` - Register for event (Protected)
- `DELETE /api/registrations/:id` - Cancel registration (Protected)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Protected)
- `PUT /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Delete user (Admin)

## Database Models

### User
- name, email, password, role, phone, college, createdAt

### Event
- title, description, category, date, time, venue
- organizer, maxParticipants, registeredParticipants
- registrationFee, image, status, tags
- prizes (first, second, third)
- rules, contactPerson

### Registration
- event, user, teamName, teamMembers
- status, paymentStatus, registeredAt

## User Roles

1. **User** - Regular attendee
   - Register for events
   - View events
   - Manage own registrations

2. **Organizer** - Event creator
   - All user permissions
   - Create and manage events
   - View event registrations

3. **Admin** - System administrator
   - All permissions
   - User management
   - Dashboard access

## Development

### Running in Development Mode

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

## Future Enhancements

- Payment integration
- Email notifications
- QR code for event tickets
- Event certificates
- Social media sharing
- Event analytics
- Mobile app

## License

ISC

## Author

Created for college fest event management
