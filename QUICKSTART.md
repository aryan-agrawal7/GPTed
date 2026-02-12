# Quick Start Guide - Fest Event Management System

## 🚀 Getting Started

Follow these steps to set up and run the application:

### Step 1: Install MongoDB

You need MongoDB installed on your system:
- Download from: https://www.mongodb.com/try/download/community
- Or install via package manager
- Make sure MongoDB is running on `mongodb://localhost:27017`

### Step 2: Setup Backend

Open a terminal in the project directory:

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Edit .env file if needed (MongoDB connection, JWT secret)
# The default .env should work for local development

# Start the backend server
npm run dev
```

The backend will start on http://localhost:5000

### Step 3: Setup Frontend

Open a **NEW terminal** in the project directory:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will automatically open at http://localhost:3000

### Step 4: Test the Application

1. **Register a new account:**
   - Go to http://localhost:3000/register
   - Create an account with role "Organizer" to create events

2. **Login:**
   - Use your credentials to login

3. **Create an Event:**
   - Click "Create Event" in the navigation
   - Fill in event details and submit

4. **Browse Events:**
   - Click "Events" to see all events
   - Use filters to search by category or status

5. **Register for Event:**
   - Click on an event to view details
   - Click "Register for Event" button

6. **View Registered Events:**
   - Click "My Events" to see events you've registered for

## 📋 Default Test Data

You can create test accounts with different roles:

**Organizer Account:**
- Can create and manage events
- Role: "organizer"

**Admin Account:**
- Full access including dashboard
- Role: "admin" (needs to be set manually in database or during registration)

**User Account:**
- Can browse and register for events
- Role: "user" (default)

## 🔍 Troubleshooting

### Backend won't start:
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify .env file configuration

### Frontend won't start:
- Make sure dependencies are installed (`npm install`)
- Check if port 3000 is available
- Clear node_modules and reinstall if needed

### Can't login:
- Make sure backend is running
- Check browser console for errors
- Verify MongoDB connection

### Events not showing:
- Make sure you've created at least one event
- Check browser console and backend logs for errors

## 📁 Project Structure

```
llal/
├── backend/              # Express.js API
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── .env             # Environment variables
│   ├── server.js        # Entry point
│   └── package.json
│
├── frontend/            # React app
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Auth context
│   │   ├── utils/       # API utilities
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── package.json
│
└── README.md            # Main documentation
```

## 🎯 Key Features to Test

1. **Authentication:**
   - Register with different roles
   - Login/Logout
   - Protected routes

2. **Event Management:**
   - Create event (as organizer/admin)
   - View event details
   - Edit/delete events (organizer who created it)
   - Filter and search events

3. **Registration:**
   - Register for events
   - View registered events
   - Cancel registration

4. **Admin Features:**
   - Dashboard with statistics (admin only)
   - View all users
   - View all events

## 🔐 API Authentication

The API uses JWT (JSON Web Tokens) for authentication:
- Token is stored in localStorage
- Sent in Authorization header: `Bearer <token>`
- Expires after 7 days (configurable in .env)

## 📝 Next Steps

After successfully running the application:

1. Explore all features
2. Customize UI/styling as needed
3. Add more features based on requirements
4. Configure for production deployment

## ⚙️ Environment Variables

**Backend (.env):**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fest-management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend (.env - optional):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Check console logs for errors
4. Make sure MongoDB is running

Happy coding! 🎉
