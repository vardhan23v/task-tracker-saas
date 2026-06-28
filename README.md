# Premium SaaS Task Tracker

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Live%20on%20Vercel-success?style=for-the-badge&logo=vercel)](https://task-tracker-rose-ten-60.vercel.app)

A production-ready, beautiful task management application built with the MERN stack. Designed with a focus on UI/UX, it features glassmorphism aesthetics, smooth Framer Motion animations, and responsive design.

## Features
- **Dashboard Overview**: Key metrics for Total, Completed, Pending, and High Priority tasks.
- **Task Management**: Create, Read, Update, Delete, Duplicate, and Archive tasks.
- **Categorization**: Organize by priority, status, category, and due date.
- **Premium UI/UX**: 
  - Glassmorphism design system
  - Smooth Framer Motion animations and page transitions
  - Custom scrollbars and gradients
  - Responsive layout (Mobile, Tablet, Desktop)
- **Validation**: Frontend (React Hook Form) and Backend (Mongoose) validation.
- **Notifications**: Toast notifications for user actions.

## Tech Stack
**Frontend:** React.js (Vite), Tailwind CSS v4, Framer Motion, React Router, React Hook Form, Axios, Lucide React
**Backend:** Node.js, Express.js, MongoDB (Mongoose)

## Folder Structure
```
task-tracker/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application views (Dashboard)
│   │   ├── index.css       # Tailwind config and global styles
│   │   └── App.jsx         # Main router and layout
│   └── package.json
└── server/                 # Node.js Backend
    ├── config/             # DB connection
    ├── controllers/        # Route logic
    ├── models/             # Mongoose schemas
    ├── routes/             # API endpoints
    └── package.json
```

## Installation & Setup

1. **Clone the repository or navigate to the project directory.**
2. **Install Backend Dependencies:**
   ```bash
   cd server
   npm install
   ```
3. **Configure Backend Environment:**
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```
4. **Start the Backend Server:**
   ```bash
   npm run dev # or node index.js
   ```

5. **Install Frontend Dependencies:**
   ```bash
   cd ../client
   npm install
   ```
6. **Start the Frontend Development Server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or the port specified by Vite).

## API Endpoints

- `GET /api/tasks` - Get all tasks (supports query params: status, priority, category, search, sort)
- `GET /api/tasks/:id` - Get a single task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update an existing task
- `PATCH /api/tasks/:id/status` - Update task status quickly
- `PATCH /api/tasks/:id/archive` - Archive a task
- `PATCH /api/tasks/:id/duplicate` - Duplicate a task
- `DELETE /api/tasks/:id` - Delete a task

## Future Improvements
- **Authentication**: Integrate JWT based user authentication.
- **Drag-and-Drop**: Implement Kanban board view using `dnd-kit`.
- **Advanced Filtering**: Add combined filter states and date range pickers.
- **Offline Mode**: Implement Service Workers and local storage sync.
