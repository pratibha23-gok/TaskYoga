# Ekam Everyday - Full Stack Yoga App

A complete full-stack yoga app built with **React.js + Tailwind CSS** (frontend) and **Node.js + Express.js** (backend), featuring JWT authentication, MongoDB database, and real-time updates with Socket.IO.

## 📋 Project Overview

**Ekam Everyday** is a production-ready yoga app that allows:

- Users to browse and practice yoga sequences
- Sequences filtered by duration (20/30/40 minutes) and intensity (Easy/Medium/Hard)
- Admins to create and manage yoga sequences
- Real-time notifications when new sequences are added
- Secure JWT-based authentication

---

## 🚀 Quick Start

### Prerequisites

- Node.js v14+ ([https://nodejs.org/](https://nodejs.org/))
- MongoDB running locally or Atlas connection string
- npm (comes with Node.js)

### Installation & Running (5 minutes)

#### 1. Clone or extract the project

```bash
cd TaskYoga
```

#### 2. Set up MongoDB

```bash
# Option A: Local MongoDB (Windows)
mongod

# Option B: Use MongoDB Atlas (Cloud)
# Create account at https://www.mongodb.com/cloud/atlas
# Get connection string and add to backend/.env
```

#### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env

# Edit .env with your settings:
# MONGO_URI=mongodb://localhost:27017/ekam-everyday
# JWT_SECRET=your_secure_key_here

# Seed database with sample data
npm run seed

# Start backend (runs on http://localhost:5000)
npm run dev
```

#### 4. Frontend Setup (in new terminal)

```bash
cd frontend
npm install

# Start frontend (runs on http://localhost:5173)
npm run dev
```

**✓ App is ready!** Visit http://localhost:5173

---

## 🔐 Test Accounts

After running `npm run seed` in backend, use these credentials:

| Role  | Email             | Password  |
| ----- | ----------------- | --------- |
| Admin | admin@example.com | Admin@123 |
| User  | user@example.com  | User@123  |

---

## 📁 Project Structure

```
TaskYoga/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js              # User schema with auth
│   │   └── Sequence.js          # Sequence schema with auto-duration
│   ├── controllers/
│   │   ├── authController.js    # Login/register logic
│   │   └── sequenceController.js # CRUD operations
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   └── sequences.js         # Sequence endpoints
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT verification
│   │   └── adminMiddleware.js   # Admin role check
│   ├── seed/
│   │   └── seedAsanas.js        # Sample data seeding
│   ├── server.js                # Express + Socket.IO app
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx       # Navigation bar
│   │   │   ├── FilterBar.jsx    # Duration & intensity filters
│   │   │   ├── SequenceCard.jsx # Sequence preview
│   │   │   └── AsanaList.jsx    # Asana list display
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Featured sequences
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   ├── SequenceList.jsx # Browse all sequences
│   │   │   ├── SequencePlay.jsx # Sequence details
│   │   │   └── AdminAddSequence.jsx # Create sequence (admin)
│   │   ├── context/
│   │   │   ├── AuthContext.jsx  # Auth state management
│   │   │   └── ProtectedRoute.jsx # Route protection
│   │   ├── api/
│   │   │   └── axios.js         # API client with token handling
│   │   ├── App.jsx              # Main component with routing
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Tailwind styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
│
└── README.md (this file)
```

---

## 🔧 API Endpoints

### Authentication

```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user
GET    /api/auth/me                Get current user (protected)
```

### Sequences (Public)

```
GET    /api/sequences              List all sequences (with filters)
GET    /api/sequences?duration=20&intensity=Easy
GET    /api/sequences/:id          Get single sequence
```

### Sequences (Admin Only)

```
POST   /api/sequences              Create new sequence
PUT    /api/sequences/:id          Update sequence
DELETE /api/sequences/:id          Delete sequence
```

---

## 🎨 Key Features

### Frontend Features

- ✅ Modern responsive UI with Tailwind CSS
- ✅ JWT-based authentication with local storage
- ✅ Role-based access control (User/Admin)
- ✅ Real-time sequence filtering
- ✅ Dynamic asana list with image placeholders
- ✅ Admin panel to create/manage sequences
- ✅ Auto-calculated sequence duration
- ✅ Protected routes for admin-only pages

### Backend Features

- ✅ Express.js REST API
- ✅ MongoDB with Mongoose ODM
- ✅ JWT token-based security
- ✅ Bcrypt password hashing
- ✅ Pre-save hooks for auto-duration calculation
- ✅ CORS enabled for frontend
- ✅ Comprehensive error handling
- ✅ Socket.IO for real-time updates
- ✅ Seed script with sample data

### Database

- ✅ Mongoose schemas with validation
- ✅ Automatic timestamps (createdAt, updatedAt)
- ✅ Duration auto-calculation from asanas
- ✅ Role-based user model
- ✅ Pre-save middleware hooks

---

## 🔑 Key Implementation Details

### Auto-Duration Calculation

```javascript
// In backend/models/Sequence.js
sequenceSchema.pre("save", function (next) {
  if (this.asanas && this.asanas.length > 0) {
    this.duration = this.asanas.reduce(
      (total, asana) => total + (asana.duration || 0),
      0
    );
  }
  next();
});
```

### JWT Authentication

```javascript
// Login endpoint returns token
const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

// Frontend saves to localStorage
localStorage.setItem("authToken", token);

// Axios interceptor attaches token to requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### Role-Based Access Control

```javascript
// Admin-only endpoints protected by middleware
router.post("/sequences", protect, admin, createSequence);

// Check JWT and load user
const protect = async (req, res, next) => {
  const decoded = jwt.verify(token, JWT_SECRET);
  req.user = await User.findById(decoded.id);
  next();
};

// Check admin role
const admin = (req, res, next) => {
  if (req.user.role === "admin") next();
  else res.status(403).json({ message: "Not authorized as admin" });
};
```

---

## 📊 Database Schema

### User Model

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### Sequence Model

```javascript
{
  name: String,
  description: String,
  duration: Number (auto-calculated from asanas, in seconds),
  intensity: 'Easy' | 'Medium' | 'Hard',
  asanas: [{
    name: String,
    description: String,
    duration: Number (in seconds)
  }],
  createdBy: ObjectId (User reference),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🌐 Sample API Requests

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Yoga",
    "email": "jane@example.com",
    "password": "Password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin@123"
  }'
```

### Get All Sequences (with filter)

```bash
curl http://localhost:5000/api/sequences?duration=20&intensity=Easy
```

### Get Single Sequence

```bash
curl http://localhost:5000/api/sequences/[SEQUENCE_ID]
```

### Create Sequence (Admin)

```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer [JWT_TOKEN]" \
  -d '{
    "name": "Sunset Flow",
    "description": "Relaxing evening sequence",
    "intensity": "Easy",
    "asanas": [
      {
        "name": "Tadasana",
        "description": "Mountain pose",
        "duration": 300
      },
      {
        "name": "Shavasana",
        "description": "Corpse pose",
        "duration": 300
      }
    ]
  }'
```

---

## 🗄️ Seed Data

The seed script creates:

- **1 Admin User** (admin@example.com / Admin@123)
- **1 Sample User** (user@example.com / User@123)
- **3 Complete Sequences** (Easy, Medium, Hard)
  - Each sequence: 20 minutes (1200 seconds)
  - Each sequence: 5 asanas (240 seconds each)

To re-seed: `cd backend && npm run seed`

---

## 🔒 Security Features

✅ **Passwords hashed** with bcryptjs (10 salt rounds)  
✅ **JWT tokens** with 7-day expiration  
✅ **Protected endpoints** requiring valid JWT  
✅ **Admin verification** for sensitive operations  
✅ **CORS enabled** for frontend origin only  
✅ **Input validation** on all endpoints  
✅ **Token refresh** via login re-authentication

### Production Security Checklist

- [ ] Use HTTPS/SSL in production
- [ ] Implement rate limiting (express-rate-limit)
- [ ] Add input sanitization (joi, express-validator)
- [ ] Enable HELMET.js for HTTP headers
- [ ] Use environment secrets manager
- [ ] Enable CORS only for known domains
- [ ] Implement password reset functionality
- [ ] Add email verification for accounts
- [ ] Use secure JWT secret (>30 chars)
- [ ] Enable MongoDB authentication
- [ ] Regular security audits
- [ ] Monitor for CVE vulnerabilities

---

## 📦 Technologies Used

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first styling
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Socket.IO Client** - Real-time updates

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for auth
- **Bcryptjs** - Password hashing
- **Socket.IO** - Real-time server
- **CORS** - Cross-origin requests
- **Dotenv** - Environment variables

---

## 🔄 Real-Time Updates (Socket.IO)

Backend emits `sequence:created` event when admin creates sequence:

```javascript
io.emit("sequence:created", newSequence);
```

Frontend listens for real-time updates:

```javascript
socket.on("sequence:created", (sequence) => {
  // Refresh sequences list
  fetchSequences();
});
```

---

## 🚀 Deployment Guide

### Backend Deployment (Heroku example)

```bash
# 1. Create Procfile
echo "web: node server.js" > Procfile

# 2. Set production env vars in Heroku dashboard
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_production_secret
NODE_ENV=production

# 3. Deploy
git push heroku main
```

### Frontend Deployment (Vercel example)

```bash
# 1. Create .env.production
VITE_API_URL=https://your-api.herokuapp.com/api

# 2. Deploy
npm run build
vercel --prod
```

---

## 🐛 Troubleshooting

| Issue                       | Solution                                                         |
| --------------------------- | ---------------------------------------------------------------- |
| "Cannot connect to MongoDB" | Ensure MongoDB running (`mongod`) or update MONGO_URI in .env    |
| "CORS error"                | Check backend .env FRONTEND_URL matches your frontend URL        |
| "401 Unauthorized"          | Token expired. Logout and login again. Check JWT_SECRET matches. |
| "Asana images not loading"  | Requires internet for Unsplash API. Offline: images won't load.  |
| "Cannot GET /api/sequences" | Backend not running. Start backend with `npm run dev`            |
| "Port 5000 already in use"  | Change PORT in backend/.env or kill process using port           |

---

## 📚 Documentation Links

- **Backend README:** `backend/README.md`
- **Frontend README:** `frontend/README.md`
- **MongoDB:** https://docs.mongodb.com/
- **Express.js:** https://expressjs.com/
- **React:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/

---

## 📝 Sample Response Formats

### GET /api/sequences (Success)

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "20-min Sequence — Easy",
      "description": "A gentle sequence...",
      "duration": 1200,
      "intensity": "Easy",
      "asanas": [
        {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Tadasana",
          "description": "Mountain pose",
          "duration": 240
        }
      ],
      "createdBy": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Admin User",
        "email": "admin@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### POST /api/auth/login (Success)

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439010",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

---

## 🤝 Contributing

To extend the app:

1. **Add new sequence types:** Update Intensity enum in Sequence model
2. **Add filters:** Modify `GET /api/sequences` query params
3. **New pages:** Create in `frontend/src/pages/` and add to `App.jsx` routes
4. **Real-time features:** Emit Socket.IO events in backend controllers
5. **Database fields:** Update schemas and re-run seed

---

## 📄 License

This project is provided as-is for educational and personal use.

---

## 🆘 Support

- Check `backend/README.md` and `frontend/README.md` for specific issues
- Review API endpoints and schema documentation above
- Verify .env configuration matches your setup
- Ensure MongoDB and Node dependencies installed correctly

---

**Happy Yoga! 🧘‍♀️🧘‍♂️**

_Ekam Everyday - One practice at a time_
