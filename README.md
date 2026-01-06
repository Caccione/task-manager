# Task Manager - Full Stack Application

A modern task management application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- User authentication (signup/login with JWT)
- Create, read, update, and delete tasks
- Mark tasks as complete/incomplete
- Set task priority (low, medium, high)
- Add due dates to tasks
- Clean and responsive UI
- Secure REST API

## Tech Stack

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Vite
- React Router
- Axios for API calls

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (running locally or MongoDB Atlas account)

## Installation

1. Clone or navigate to the project directory:
```bash
cd task-manager
```

2. Install all dependencies (root, backend, and frontend):
```bash
npm run install-all
```

3. Set up environment variables for the backend:
```bash
cd backend
cp .env.example .env
```

4. Edit `backend/.env` and configure your settings:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secure_random_secret_key_here
NODE_ENV=development
```

## Running the Application

### Option 1: Run everything concurrently (Recommended)

From the root directory:
```bash
npm run dev
```

This will start both the backend (port 5000) and frontend (port 3000) simultaneously.

### Option 2: Run backend and frontend separately

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Create a new account by clicking "Sign Up"
3. Log in with your credentials
4. Start adding tasks with the form at the top
5. Click the checkbox to mark tasks as complete
6. Click the trash icon to delete tasks
7. Use the logout button when you're done

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks (Protected routes - require JWT token)
- `GET /api/tasks` - Get all tasks for the authenticated user
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Project Structure

```
task-manager/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── models/
│   │   ├── User.js          # User model
│   │   └── Task.js          # Task model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── tasks.js         # Task CRUD routes
│   ├── .env.example         # Environment variables template
│   ├── package.json
│   └── server.js            # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx     # Login/Signup component
│   │   │   ├── Dashboard.jsx # Main dashboard
│   │   │   ├── TaskForm.jsx  # Add task form
│   │   │   └── TaskList.jsx  # Task list display
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js       # Vite configuration
├── .gitignore
├── package.json             # Root package.json
└── README.md
```

## MongoDB Setup

### Using Local MongoDB
1. Install MongoDB on your machine
2. Start MongoDB service:
```bash
mongod
```

### Using MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env` with your Atlas connection string

## Security Notes

- Never commit your `.env` file
- Change the `JWT_SECRET` to a strong random string in production
- Use HTTPS in production
- Keep dependencies updated

## Future Enhancements

- Edit existing tasks
- Filter tasks by status or priority
- Search functionality
- Task categories/tags
- Drag and drop reordering
- Email notifications for due dates
- Dark mode
- Mobile app version

## License

ISC

## Contributing

Feel free to fork this project and submit pull requests for any improvements!
