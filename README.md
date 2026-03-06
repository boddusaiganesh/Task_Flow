# TaskFlow – Scalable REST API with Authentication & Role-Based Access

A full-stack task management application with a **Node.js/Express** backend and **React** frontend, featuring JWT authentication, role-based access control, and comprehensive API documentation.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)

---

## 🚀 Features

### Backend
- ✅ **User Registration & Login** – Password hashing with bcrypt, JWT token generation
- ✅ **Role-Based Access Control** – `user` and `admin` roles with middleware guards
- ✅ **CRUD API for Tasks** – Create, Read, Update, Delete with ownership checks
- ✅ **API Versioning** – All routes under `/api/v1`
- ✅ **Input Validation** – express-validator with detailed error messages
- ✅ **Swagger API Docs** – Interactive documentation at `/api-docs`
- ✅ **Security** – Helmet, rate limiting, mongo-sanitize, HPP protection
- ✅ **Pagination & Filtering** – Query by status, priority, with page/limit support

### Frontend
- ✅ **Modern Dark UI** – Premium design with Inter font, glassmorphism, animations
- ✅ **Auth Flow** – Login & Register pages with form validation
- ✅ **Protected Dashboard** – JWT-gated with auto-redirect
- ✅ **Task Management** – Full CRUD with modal forms
- ✅ **Real-time Feedback** – Toast notifications for all API responses
- ✅ **Stats & Filters** – Dashboard stats cards, search bar, status filters

---

## 📁 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route handlers (auth, tasks)
│   │   ├── middleware/      # Auth, role-check, error handler
│   │   ├── models/          # Mongoose schemas (User, Task)
│   │   ├── routes/v1/       # Versioned API routes
│   │   ├── utils/           # Swagger configuration
│   │   ├── validators/      # Input validation rules
│   │   └── server.js        # Express app entry point
│   ├── .env                 # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, TaskCard, TaskModal, ProtectedRoute
│   │   ├── context/         # AuthContext (JWT state management)
│   │   ├── pages/           # Login, Register, Dashboard
│   │   ├── services/        # Axios API wrapper
│   │   ├── App.jsx          # Root component with routing
│   │   └── index.css        # Complete design system
│   └── vite.config.js       # Vite config with API proxy
├── README.md
└── SCALABILITY.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the Repository
```bash
git clone <repo-url>
cd Project
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file (already included):
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` with an API proxy to `http://localhost:5000`.

---

## 📚 API Documentation

Interactive Swagger docs available at: **http://localhost:5000/api-docs**

### Auth Endpoints
| Method | Endpoint               | Description        | Access  |
|--------|------------------------|--------------------|---------|
| POST   | `/api/v1/auth/register`| Register new user  | Public  |
| POST   | `/api/v1/auth/login`   | Login user         | Public  |
| GET    | `/api/v1/auth/me`      | Get current user   | Private |

### Task Endpoints
| Method | Endpoint                   | Description         | Access       |
|--------|----------------------------|---------------------|--------------|
| GET    | `/api/v1/tasks`            | List user's tasks   | Private      |
| POST   | `/api/v1/tasks`            | Create task         | Private      |
| GET    | `/api/v1/tasks/:id`        | Get single task     | Private      |
| PUT    | `/api/v1/tasks/:id`        | Update task         | Private      |
| DELETE | `/api/v1/tasks/:id`        | Delete task         | Private      |
| GET    | `/api/v1/tasks/admin/all`  | All tasks (admin)   | Admin only   |

### Example Requests

**Register:**
```json
POST /api/v1/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Create Task (with Bearer token):**
```json
POST /api/v1/tasks
Authorization: Bearer <jwt-token>
{
  "title": "Complete project report",
  "description": "Write the Q4 report",
  "priority": "high",
  "status": "pending"
}
```

---

## 🗄️ Database Schema

### User
| Field     | Type   | Constraints                        |
|-----------|--------|------------------------------------|
| name      | String | Required, max 50 chars             |
| email     | String | Required, unique, valid email      |
| password  | String | Required, min 6 chars, hashed      |
| role      | String | Enum: `user`, `admin` (default: user) |

### Task
| Field       | Type     | Constraints                          |
|-------------|----------|--------------------------------------|
| title       | String   | Required, max 100 chars              |
| description | String   | Optional, max 500 chars              |
| status      | String   | Enum: `pending`, `in-progress`, `completed` |
| priority    | String   | Enum: `low`, `medium`, `high`        |
| dueDate     | Date     | Optional                             |
| user        | ObjectId | Reference to User (auto-set)         |

---

## 🔐 Security Features

- **Password Hashing** – bcrypt with 12 salt rounds
- **JWT Authentication** – Tokens with configurable expiry
- **Role-Based Access** – Middleware-enforced authorization
- **Input Sanitization** – express-mongo-sanitize prevents NoSQL injection
- **Rate Limiting** – 100 requests per 15 minutes per IP
- **HTTP Security Headers** – Helmet.js
- **Parameter Pollution Protection** – HPP middleware
- **Validation** – express-validator on all inputs

---

## 📖 Scalability Notes

See [SCALABILITY.md](./SCALABILITY.md) for detailed notes on:
- Microservices architecture migration path
- Redis caching strategies
- Load balancing & horizontal scaling
- Docker containerization
- Database optimization

---

## 🛠️ Tech Stack

| Layer      | Technology          |
|------------|---------------------|
| Runtime    | Node.js 18+         |
| Framework  | Express.js 4.x      |
| Database   | MongoDB + Mongoose   |
| Auth       | JWT + bcryptjs       |
| Validation | express-validator    |
| API Docs   | Swagger (swagger-jsdoc + swagger-ui-express) |
| Frontend   | React 18 + Vite      |
| HTTP Client| Axios                |
| Icons      | Lucide React         |
| Toasts     | React-Toastify       |

---

## 📜 License

MIT
