<div align="center">

# 📝 Task Tracker SaaS

**A premium, production-ready task management application built with the MERN stack.**  
Designed with a focus on UI/UX, featuring glassmorphism aesthetics, smooth Framer Motion animations, and a fully responsive layout.

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://task-tracker-rose-ten-60.vercel.app)

</div>

<hr />

## 🚀 Live Demo

Experience the live application here: **[task-tracker-rose-ten-60.vercel.app](https://task-tracker-rose-ten-60.vercel.app)**

## ✨ Key Features

- **Comprehensive Dashboard**: View key metrics at a glance, including Total, Completed, Pending, and High Priority tasks.
- **Full CRUD Capabilities**: Easily Create, Read, Update, Delete, Duplicate, and Archive tasks.
- **Smart Organization**: Categorize and filter tasks by priority, status, category, and due date.
- **Premium UI/UX Design**:
  - Implementation of a modern **Glassmorphism** design system.
  - Fluid **Framer Motion** animations and seamless page transitions.
  - Custom scrollbars, gradients, and fully responsive layouts (Mobile, Tablet, Desktop).
- **Robust Validation**: Dual-layer validation using React Hook Form on the frontend and Mongoose on the backend.
- **Real-time Feedback**: Toast notifications to keep users informed of their actions.

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), Tailwind CSS v4, Framer Motion, React Router, React Hook Form, Axios, Lucide React
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)

## 🗂️ Project Structure

```text
task-tracker/
├── client/                 # React Frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application views (e.g., Dashboard)
│   │   ├── index.css       # Tailwind configuration and global styles
│   │   └── App.jsx         # Main router and layout structure
│   └── package.json
└── server/                 # Node.js Backend application
    ├── config/             # Database connection setup
    ├── controllers/        # Route logic and handlers
    ├── models/             # Mongoose database schemas
    ├── routes/             # API endpoint definitions
    └── package.json
```

## 🚦 Getting Started

### 1. Backend Setup

1. **Navigate to the server directory**:
   ```bash
   cd server
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment variables**:
   Create a `.env` file in the `server` directory and add your MongoDB connection string:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```
4. **Start the backend server**:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. **Navigate to the client directory**:
   ```bash
   cd ../client
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the frontend development server**:
   ```bash
   npm run dev
   ```
   *The application will now be accessible at `http://localhost:5173`.*

## 🔌 API Endpoints

- `GET /api/tasks` - Retrieve all tasks (supports query params: `status`, `priority`, `category`, `search`, `sort`)
- `GET /api/tasks/:id` - Retrieve a single task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update an existing task completely
- `PATCH /api/tasks/:id/status` - Quickly update a task's status
- `PATCH /api/tasks/:id/archive` - Archive a task
- `PATCH /api/tasks/:id/duplicate` - Duplicate a task
- `DELETE /api/tasks/:id` - Delete a task permanently

## 🚀 Future Roadmap

- [ ] **Authentication**: Integrate secure JWT-based user authentication.
- [ ] **Kanban Board**: Implement a drag-and-drop Kanban view using `dnd-kit`.
- [ ] **Advanced Filtering**: Add combined filter states and date range pickers for precise searching.
- [ ] **Offline Mode**: Implement Service Workers and local storage sync for reliable offline usage.

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/vardhan23v">Sree Vardhan V</a></sub>
</div>
