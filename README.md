# School Management System

A modern, full-stack web application designed to streamline school operations. This system provides a comprehensive dashboard for managing students, teachers, and administrative tasks with a beautiful, responsive user interface.

## 🚀 Features

### Frontend
- **Interactive Dashboard**: Real-time overview of key metrics (Total Students, Teachers, Classes).
- **Student Management**: View, add, and manage student records.
- **Teacher Directory**: Access teacher profiles and information.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS, accessible on desktop and mobile.
- **Modern UI/UX**: Smooth animations with Framer Motion and clean iconography using Lucide React.
- **Dark Mode Support**: (If applicable, otherwise "Polished Aesthetic").

### Backend
- **RESTful API**: Robust API built with Node.js and Express.
- **Database Integration**: Data persistence using Prisma ORM.
- **Data Seeding**: Scripts to populate the database with initial demo data.
- **CORS Enabled**: Secure cross-origin resource sharing.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: (Assuming SQLite/PostgreSQL based on Prisma, default is often SQLite for local dev, but I will describe generic "Database")

## 📦 Installation & Setup

Follow these steps to get the project running locally.

### Prerequisites
- Node.js (v18 or higher)
- npm (Node Package Manager)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd school-management-system
```

### 2. Backend Setup
The backend handles API requests and database operations.

```bash
# Navigate to the server directory
cd server

# Install dependencies
npm install

# Initialize the database (Prisma)
npx prisma generate
npx prisma db push

# Start the development server
npm run dev
```
The server will start on `http://localhost:3000` (or the port specified in your logs).

### 3. Frontend Setup
The frontend delivers the user interface.

```bash
# Open a new terminal and navigate to the root directory
# If you are still in 'server', go back up one level:
cd ..

# Install dependencies
npm install

# Start the development server
npm run dev
```
The frontend will typically run on `http://localhost:5173`. Open this URL in your browser to view the app.

## 🗃️ How to Add Data (Seeding)

The project includes a seed script to populate your database with dummy data for testing purposes.

1.  Ensure your backend server dependencies are installed.
2.  Navigate to the `server` directory.
3.  Run the seed command:

```bash
cd server
npm run seed
```

This will trigger `src/seed.js` which clears existing data and adds sample records for students, teachers, and classes.

## 📝 API Endpoints

(Optional: Add brief documentation if API routes are known, e.g.)
- `GET /api/students` - Fetch all students
- `GET /api/teachers` - Fetch all teachers
- `GET /api/stats` - Get dashboard statistics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
