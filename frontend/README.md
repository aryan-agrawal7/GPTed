# Fest Event Management System - Frontend

React frontend for the Fest Event Management System.

## Features

- User authentication (Login/Register)
- Browse and search events
- Event filtering by category and status
- Event registration
- User dashboard to view registered events
- Event creation for organizers/admins
- Admin dashboard with statistics

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (optional):
Create a `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Pages

- **Home** - Landing page with features
- **Events** - Browse all events with filters
- **Event Details** - View event details and register
- **Login/Register** - User authentication
- **My Events** - View registered events
- **Create Event** - Create new events (Organizer/Admin)
- **Dashboard** - Admin dashboard (Admin only)

## User Roles

- **User** - Can browse and register for events
- **Organizer** - Can create and manage their own events
- **Admin** - Full access to all features and admin dashboard

## Technologies

- React 18
- React Router v6
- Axios
- CSS3
